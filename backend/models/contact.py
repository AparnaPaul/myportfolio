from pydantic import BaseModel, Field, EmailStr, validator
from typing import Optional
from datetime import datetime
import uuid


class ContactCreate(BaseModel):
    """Schema for creating a new contact submission"""
    name: str = Field(..., min_length=2, max_length=100)
    email: EmailStr
    message: str = Field(..., min_length=10, max_length=1000)

    @validator('name')
    def name_must_not_be_empty(cls, v):
        if not v.strip():
            raise ValueError('Name cannot be empty or only whitespace')
        return v.strip()

    @validator('message')
    def message_must_not_be_empty(cls, v):
        if not v.strip():
            raise ValueError('Message cannot be empty or only whitespace')
        return v.strip()

    class Config:
        json_schema_extra = {
            "example": {
                "name": "John Doe",
                "email": "john@example.com",
                "message": "I'd like to discuss a potential project collaboration."
            }
        }


class Contact(BaseModel):
    """Complete contact model with all fields"""
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    message: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)
    status: str = Field(default='new')
    ip_address: Optional[str] = None

    class Config:
        json_schema_extra = {
            "example": {
                "id": "507f1f77bcf86cd799439011",
                "name": "John Doe",
                "email": "john@example.com",
                "message": "I'd like to discuss a potential project collaboration.",
                "timestamp": "2025-01-15T10:30:00Z",
                "status": "new",
                "ip_address": "192.168.1.1"
            }
        }


class ContactResponse(BaseModel):
    """Response schema for contact submission"""
    success: bool
    message: str
    data: Optional[dict] = None


class ContactListResponse(BaseModel):
    """Response schema for listing contacts"""
    success: bool
    count: int
    data: list
