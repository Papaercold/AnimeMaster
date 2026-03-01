from flask import Blueprint, request, jsonify
from flask.views import MethodView
from passlib.hash import pbkdf2_sha256
from flask_jwt_extended import create_access_token
from ..extensions import db
from ..models import User

bp = Blueprint('auth', __name__, url_prefix='/api')

class RegisterAPI(MethodView):
    def post(self):
        data = request.json
        if User.query.filter_by(username=data['username']).first():
            return jsonify({"message": "Username already exists"}), 400
        
        new_user = User(
            username=data['username'],
            password_hash=pbkdf2_sha256.hash(data['password'])
        )
        db.session.add(new_user)
        db.session.commit()
        return jsonify({"message": "User created"}), 201

class LoginAPI(MethodView):
    def post(self):
        data = request.json
        user = User.query.filter_by(username=data['username']).first()
        
        if user and pbkdf2_sha256.verify(data['password'], user.password_hash):
            access_token = create_access_token(identity=str(user.id))
            return jsonify(access_token=access_token, username=user.username), 200
        
        return jsonify({"message": "Invalid credentials"}), 401

# register routes
bp.add_url_rule('/register', view_func=RegisterAPI.as_view('register'))
bp.add_url_rule('/login', view_func=LoginAPI.as_view('login'))