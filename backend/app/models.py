from datetime import datetime
from .extensions import db

# user class
class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(80), unique=True, nullable=False)
    password_hash = db.Column(db.String(128), nullable=False)
    items = db.relationship('LibraryItem', backref='owner', lazy=True)

# library item class
class LibraryItem(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    mal_id = db.Column(db.Integer, nullable=False)
    title = db.Column(db.String(200), nullable=False)
    type = db.Column(db.String(50))
    image_url = db.Column(db.String(500))
    notes = db.Column(db.Text, default="")
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)

    def to_dict(self):
        return {
            "mal_id": self.mal_id,
            "title": self.title,
            "type": self.type,
            "notes": self.notes,
            "images": { "jpg": { "large_image_url": self.image_url } }
        }

# API cache class
class ApiCache(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    endpoint = db.Column(db.String(100), unique=True, nullable=False)
    data = db.Column(db.Text, nullable=False)
    last_updated = db.Column(db.DateTime, default=datetime.utcnow)