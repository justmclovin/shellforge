document.addEventListener('DOMContentLoaded', function() {
    const generateBtn = document.getElementById('generate-btn');
    const copyBtn = document.getElementById('copy-btn');
    const copyListenerBtn = document.getElementById('copy-listener-btn');
    
    generateBtn.addEventListener('click', generatePayload);
    copyBtn.addEventListener('click', () => copyToClipboard('payload-output'));
    copyListenerBtn.addEventListener('click', () => copyToClipboard('listener-output'));
    
    document.body.insertAdjacentHTML('beforeend', '<div class="scanline"></div>');
});

async function generatePayload() {
    const shellType = document.getElementById('shell-type').value;
    const lhost = document.getElementById('lhost').value;
    const lport = document.getElementById('lport').value;
    const obfuscate = document.getElementById('obfuscate').checked;
    const evasion = document.getElementById('evasion').checked;
    const encoding = document.getElementById('encoding').value;
    
    if (!lhost || !lport) {
        alert('Please fill in LHOST and LPORT');
        return;
    }
    
    const btn = document.getElementById('generate-btn');
    btn.innerHTML = '<span>⚡ GENERATING...</span>';
    btn.disabled = true;
    
    try {
        const response = await fetch('/generate', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                shell_type: shellType,
                lhost: lhost,
                lport: lport,
                obfuscate: obfuscate,
                evasion: evasion,
                encode: encoding || null
            })
        });
        
        const data = await response.json();
        
        document.getElementById('payload-output').textContent = data.payload;
        document.getElementById('listener-output').textContent = data.listener;
        
        updateDetectionScore(data.detection_score);
        
        document.getElementById('status-obf').textContent = data.obfuscated ? 'Yes' : 'No';
        document.getElementById('status-obf').style.color = data.obfuscated ? '#00ff41' : '#808080';
        
        document.getElementById('status-av').textContent = data.evasion ? 'Yes' : 'No';
        document.getElementById('status-av').style.color = data.evasion ? '#00ff41' : '#808080';
        
        document.getElementById('status-enc').textContent = data.encoded ? 'Yes' : 'No';
        document.getElementById('status-enc').style.color = data.encoded ? '#00ff41' : '#808080';
        
    } catch (error) {
        console.error('Error:', error);
        alert('Failed to generate payload');
    } finally {
        btn.innerHTML = '<span>⚡ GENERATE PAYLOAD</span>';
        btn.disabled = false;
    }
}

function updateDetectionScore(score) {
    const fill = document.getElementById('score-fill');
    const text = document.getElementById('score-text');
    
    fill.style.width = score + '%';
    text.textContent = score + '%';
    
    if (score < 30) {
        text.style.color = '#ff0040';
    } else if (score < 70) {
        text.style.color = '#ffaa00';
    } else {
        text.style.color = '#00ff41';
    }
}

function copyToClipboard(elementId) {
    const element = document.getElementById(elementId);
    const text = element.textContent;
    
    navigator.clipboard.writeText(text).then(() => {
        const btn = event.target.closest('button');
        const originalText = btn.textContent;
        btn.textContent = '✓ Copied!';
        btn.style.background = '#00ff41';
        btn.style.color = '#000';
        
        setTimeout(() => {
            btn.textContent = originalText;
            btn.style.background = '';
            btn.style.color = '';
        }, 2000);
    }).catch(err => {
        console.error('Failed to copy:', err);
    });
}
