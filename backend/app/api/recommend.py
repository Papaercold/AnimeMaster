from flask import Blueprint, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
import requests
from ..models import LibraryItem

bp = Blueprint('recommend', __name__, url_prefix='/api')

@bp.route("/recommend", methods=["GET"])
@jwt_required()
def recommend():
    current_user_id = get_jwt_identity()
    user_items = LibraryItem.query.filter_by(user_id=current_user_id).all()
    
    if not user_items:
        return jsonify({"status": "success", "data": [], "message": "Empty library"}), 200

    type_counts = {}
    for item in user_items:
        t = item.type if item.type else "anime"
        type_counts[t] = type_counts.get(t, 0) + 1
    preferred_type = max(type_counts, key=type_counts.get)

    try:
        jikan_url = f"https://api.jikan.moe/v4/top/{preferred_type}?limit=20"
        resp = requests.get(jikan_url)
        if resp.status_code != 200:
             return jsonify({"status": "error", "message": "API Error"}), 500
        
        jikan_data = resp.json().get("data", [])
        recommended_items = []
        for item in jikan_data:
             recommended_items.append({
                "mal_id": item.get("mal_id"),
                "title": item.get("title"),
                "type": preferred_type,
                "images": item.get("images", {}),
                "score": item.get("score"),
                "year": item.get("year"),
                "status": item.get("status"),
            })
            
        return jsonify({"status": "success", "preferred_type": preferred_type, "data": recommended_items}), 200
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500