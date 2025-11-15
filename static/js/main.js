const emailForm = document.getElementById('emailForm');
const emailText = document.getElementById('emailText');
const results = document.getElementById('results');
const loading = document.getElementById('loading');

function loadExample() {
    emailText.value = `Prezados,

Espero que estejam bem. Estou escrevendo para solicitar uma atualização sobre o status do projeto que foi submetido na semana passada para análise.

Preciso dessas informações para apresentar um relatório para a diretoria na próxima sexta-feira. Caso haja alguma pendência ou documentação adicional necessária, por favor me informem.

Aguardo retorno urgente.

Atenciosamente,
João Silva`;
}

function clearForm() {
    emailText.value = '';
    results.style.display = 'none';
}

emailForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    if (!emailText.value.trim()) {
        alert('Por favor, cole o texto do email');
        return;
    }

    loading.style.display = 'block';
    results.style.display = 'none';

    const formData = new FormData();
    formData.append('email_text', emailText.value.trim());

    try {
        const response = await fetch('/classify', {
            method: 'POST',
            body: formData
        });

        const data = await response.json();

        if (response.ok) {
            displayResults(data);
        } else {
            throw new Error(data.error || 'Erro desconhecido');
        }
    } catch (error) {
        console.error('Erro:', error);
        displayError(error.message);
    } finally {
        loading.style.display = 'none';
    }
});

function displayResults(data) {
    const badgeClass = data.classification === 'Produtivo' ? 'badge-productive' : 'badge-unproductive';
    const icon = data.classification === 'Produtivo' ? 'fas fa-briefcase' : 'fas fa-heart';
    
    results.innerHTML = `
        <div class="result">
            <h4><i class="fas fa-chart-line text-primary"></i> Resultado da Classificação</h4>
            <div class="mb-3">
                <span class="badge ${badgeClass}">
                    <i class="${icon}"></i> ${data.classification}
                </span>
            </div>
            
            <div class="mb-3">
                <h6><i class="fas fa-info-circle text-info"></i> Justificativa:</h6>
                <p class="mb-0">${data.justification}</p>
            </div>
            
            <div class="mb-3">
                <h6><i class="fas fa-reply text-primary"></i> Resposta Automática Sugerida:</h6>
                <div class="response-box">${data.suggested_response}</div>
                <button class="btn btn-outline-primary btn-sm mt-2" onclick="copyResponse(event)">
                    <i class="fas fa-copy"></i> Copiar Resposta
                </button>
            </div>
            
            <small class="text-muted">
                <i class="fas fa-clock"></i> Processado em: ${data.timestamp}
            </small>
        </div>
    `;
    results.style.display = 'block';
}

function displayError(message) {
    results.innerHTML = `
        <div class="result">
            <div class="alert alert-danger">
                <i class="fas fa-exclamation-triangle"></i>
                <strong> Erro:</strong> ${message}
            </div>
        </div>
    `;
    results.style.display = 'block';
}

function copyResponse(event) {
    const responseBox = document.querySelector('.response-box');
    if (!responseBox) {
        alert('Nenhuma resposta para copiar.');
        return;
    }
    
    const responseText = responseBox.innerText || responseBox.textContent;
    
    // Verificar se o navegador suporta a Clipboard API
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(responseText).then(() => {
            showCopySuccess(event);
        }).catch(err => {
            console.error('Erro na Clipboard API:', err);
            fallbackCopyText(responseText, event);
        });
    } else {
        // Usar fallback para navegadores mais antigos
        fallbackCopyText(responseText, event);
    }
}

function showCopySuccess(event) {
    const btn = event ? event.target.closest('button') : document.querySelector('button[onclick*="copyResponse"]');
    if (!btn) return;
    
    const originalText = btn.innerHTML;
    
    btn.innerHTML = '<i class="fas fa-check"></i> Copiado!';
    btn.classList.add('btn-success');
    btn.classList.remove('btn-outline-primary');
    
    setTimeout(() => {
        btn.innerHTML = originalText;
        btn.classList.remove('btn-success');
        btn.classList.add('btn-outline-primary');
    }, 2000);
}

function fallbackCopyText(text, event) {
    try {
        // Criar elemento temporário para seleção
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        textArea.style.top = '-999999px';
        textArea.style.opacity = '0';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        
        const result = document.execCommand('copy');
        document.body.removeChild(textArea);
        
        if (result) {
            showCopySuccess(event);
        } else {
            throw new Error('execCommand failed');
        }
    } catch (err) {
        console.error('Erro no fallback de cópia:', err);
        alert('Não foi possível copiar automaticamente. Selecione o texto manualmente e pressione Ctrl+C.');
        
        // Destacar o texto para facilitar cópia manual
        const responseBox = document.querySelector('.response-box');
        if (responseBox) {
            const range = document.createRange();
            range.selectNodeContents(responseBox);
            const selection = window.getSelection();
            selection.removeAllRanges();
            selection.addRange(range);
        }
    }
}

document.addEventListener('DOMContentLoaded', function() {
    console.log('📧 Email Classifier AI - Interface carregada');
    
    emailText.focus();
    
    document.addEventListener('keydown', function(e) {
        if (e.ctrlKey && e.key === 'l') {
            e.preventDefault();
            clearForm();
        }
    });
});

window.loadExample = loadExample;
window.clearForm = clearForm;
window.copyResponse = copyResponse;