from flask import Blueprint, request, jsonify
from flask.views import MethodView
from flask_jwt_extended import jwt_required, get_jwt_identity
from ..extensions import db
from ..models import LibraryItem

bp = Blueprint('library', __name__, url_prefix='/api/library')

# --- class views 1: List operations (for /api/library) ---
class LibraryListAPI(MethodView):
    # decorators applied to all methods
    decorators = [jwt_required()]

    def get(self):
        """get user's library items"""
        current_user_id = get_jwt_identity()
        items = LibraryItem.query.filter_by(user_id=current_user_id).order_by(LibraryItem.id.desc()).all()
        return jsonify([item.to_dict() for item in items]), 200

    def post(self):
        """add new item to library"""
        current_user_id = get_jwt_identity()
        data = request.json
        
        # check for duplicates
        if LibraryItem.query.filter_by(user_id=current_user_id, mal_id=data.get('mal_id')).first():
            return jsonify({"message": "Item already in library"}), 400
        
        # create new item
        img_url = ""
        if 'images' in data and 'jpg' in data['images']:
            img_url = data['images']['jpg'].get('large_image_url', '')
            
        new_item = LibraryItem(
            mal_id=data['mal_id'],
            title=data['title'],
            type=data.get('type', 'anime'),
            image_url=img_url,
            notes=data.get('notes', ''),
            user_id=current_user_id
        )
        
        db.session.add(new_item)
        db.session.commit()
        return jsonify(new_item.to_dict()), 201


# --- 2. class views: Item operations (for /api/library/<mal_id>) ---
class LibraryItemAPI(MethodView):
    decorators = [jwt_required()]

    def delete(self, mal_id):
        """delete item from library"""
        current_user_id = get_jwt_identity()
        item = LibraryItem.query.filter_by(user_id=current_user_id, mal_id=mal_id).first()
        if not item:
            return jsonify({"message": "Item not found"}), 404
        db.session.delete(item)
        db.session.commit()
        return jsonify({"message": "Deleted"}), 200

    def put(self, mal_id):
        """update item notes"""
        current_user_id = get_jwt_identity()
        data = request.json
        item = LibraryItem.query.filter_by(user_id=current_user_id, mal_id=mal_id).first()
        if not item:
            return jsonify({"message": "Item not found"}), 404
        item.notes = data.get('notes', '')
        db.session.commit()
        return jsonify(item.to_dict()), 200

# 1. list operations bound to base path
bp.add_url_rule('', view_func=LibraryListAPI.as_view('library_list'))

# 2. item operations bound to /<mal_id>
bp.add_url_rule('/<int:mal_id>', view_func=LibraryItemAPI.as_view('library_item'))