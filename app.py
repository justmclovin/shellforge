from flask import Flask, render_template, request, jsonify
from core.shell_generator import ShellGenerator
from core.obfuscator import Obfuscator
from core.encoder import Encoder
import json

app = Flask(__name__)
app.config['SECRET_KEY'] = 'shellforge-elite-2026'

shell_gen = ShellGenerator()
obfuscator = Obfuscator()
encoder = Encoder()

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/generate', methods=['POST'])
def generate_shell():
    data = request.json
    
    shell_type = data.get('shell_type', 'bash')
    lhost = data.get('lhost', '10.10.10.10')
    lport = data.get('lport', '4444')
    obfuscate = data.get('obfuscate', False)
    encode = data.get('encode', None)
    evasion = data.get('evasion', False)
    
    payload = shell_gen.generate(shell_type, lhost, lport)
    
    if obfuscate:
        payload = obfuscator.obfuscate(payload, shell_type)
    
    if evasion:
        payload = obfuscator.add_evasion(payload, shell_type)
    
    if encode:
        payload = encoder.encode(payload, encode)
    
    listener_cmd = shell_gen.get_listener_command(lport)
    
    detection_score = obfuscator.calculate_detection_score(payload)
    
    return jsonify({
        'payload': payload,
        'listener': listener_cmd,
        'detection_score': detection_score,
        'obfuscated': obfuscate,
        'encoded': encode is not None,
        'evasion': evasion
    })

@app.route('/api/shells')
def get_shells():
    shells = shell_gen.get_available_shells()
    return jsonify(shells)

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
