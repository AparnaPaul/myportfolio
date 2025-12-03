from fastapi import APIRouter, HTTPException, Request
from motor.motor_asyncio import AsyncIOMotorDatabase
from models.contact import ContactCreate, Contact, ContactResponse, ContactListResponse
from typing import Optional
import logging

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/api/contact", tags=["Contact"])


@router.post("", response_model=ContactResponse, status_code=201)
async def create_contact(contact_data: ContactCreate, request: Request):
    """
    Submit a contact form message
    
    - **name**: Full name (2-100 characters)
    - **email**: Valid email address
    - **message**: Message content (10-1000 characters)
    """
    try:
        # Get database from app state
        db: AsyncIOMotorDatabase = request.app.state.db
        
        # Get client IP address (optional)
        client_ip = request.client.host if request.client else None
        
        # Create contact object
        contact = Contact(
            name=contact_data.name,
            email=contact_data.email,
            message=contact_data.message,
            ip_address=client_ip
        )
        
        # Insert into database
        contact_dict = contact.dict()
        result = await db.contacts.insert_one(contact_dict)
        
        if not result.inserted_id:
            raise HTTPException(status_code=500, detail="Failed to save contact message")
        
        logger.info(f"New contact submission from {contact.email}")
        
        return ContactResponse(
            success=True,
            message="Message sent successfully! I'll get back to you soon.",
            data={
                "id": contact.id,
                "timestamp": contact.timestamp.isoformat()
            }
        )
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error creating contact: {str(e)}")
        raise HTTPException(status_code=500, detail="An error occurred while processing your request")


@router.get("", response_model=ContactListResponse)
async def get_contacts(request: Request, status: Optional[str] = None, limit: int = 100):
    """
    Get all contact submissions (Admin endpoint)
    
    - **status**: Filter by status (new, read, responded)
    - **limit**: Maximum number of results (default: 100)
    """
    try:
        # Get database from app state
        db: AsyncIOMotorDatabase = request.app.state.db
        
        # Build query
        query = {}
        if status:
            query['status'] = status
        
        # Fetch contacts
        contacts = await db.contacts.find(query).sort('timestamp', -1).limit(limit).to_list(length=limit)
        
        # Remove MongoDB _id field
        for contact in contacts:
            contact.pop('_id', None)
        
        return ContactListResponse(
            success=True,
            count=len(contacts),
            data=contacts
        )
        
    except Exception as e:
        logger.error(f"Error fetching contacts: {str(e)}")
        raise HTTPException(status_code=500, detail="An error occurred while fetching contacts")
