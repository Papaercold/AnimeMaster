import requests
import json
from datetime import datetime, timedelta
from ..extensions import db
from ..models import ApiCache

class ExternalApiService:
    def __init__(self, cache_duration_hours=6):
        self.cache_duration = timedelta(hours=cache_duration_hours)

    def _get_from_cache(self, key):
        """internal method: get cached data if valid"""
        record = ApiCache.query.filter_by(endpoint=key).first()
        if record:
            if datetime.utcnow() - record.last_updated < self.cache_duration:
                print(f"Cache Hit: {key}")
                return json.loads(record.data), record
            return None, record
        return None, None

    def _save_to_cache(self, key, data, old_record=None):
        """internal method: save data to cache"""
        json_data = json.dumps(data)
        if old_record:
            old_record.data = json_data
            old_record.last_updated = datetime.utcnow()
        else:
            new_record = ApiCache(endpoint=key, data=json_data)
            db.session.add(new_record)
        db.session.commit()

    def fetch_resource(self, cache_key, url, params=None):
        """
        template method to fetch external API resource with caching
        """
        # 1. read from cache
        cached_data, old_record = self._get_from_cache(cache_key)
        if cached_data:
            return cached_data, 200

        # 2. start external fetch
        print(f"Fetching External: {url}...")
        try:
            resp = requests.get(url, params=params, timeout=10)
            if resp.status_code == 200:
                data = resp.json()
                self._save_to_cache(cache_key, data, old_record)
                return data, 200
            elif old_record:
                # API failed, return stale cache if exists
                return json.loads(old_record.data), 200
            else:
                return {"error": f"API Error: {resp.status_code}"}, resp.status_code
        except Exception as e:
            return {"error": str(e)}, 500