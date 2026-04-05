import base64
import urllib.parse

class Encoder:
    def encode(self, payload, encoding_type):
        encoders = {
            'base64': self._base64_encode,
            'url': self._url_encode,
            'hex': self._hex_encode,
            'double_base64': self._double_base64,
        }
        
        if encoding_type in encoders:
            return encoders[encoding_type](payload)
        return payload
    
    def _base64_encode(self, payload):
        encoded = base64.b64encode(payload.encode()).decode()
        return f"echo {encoded} | base64 -d | bash"
    
    def _url_encode(self, payload):
        return urllib.parse.quote(payload)
    
    def _hex_encode(self, payload):
        hex_str = payload.encode().hex()
        return f"echo {hex_str} | xxd -r -p | bash"
    
    def _double_base64(self, payload):
        first = base64.b64encode(payload.encode()).decode()
        second = base64.b64encode(first.encode()).decode()
        return f"echo {second} | base64 -d | base64 -d | bash"
