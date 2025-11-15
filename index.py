from flask import Flask, request, jsonify, render_template
from datetime import datetime
import logging
import os

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = Flask(__name__)

class EmailClassifier:
    def __init__(self):
        self.productive_keywords = [
            'suporte', 'problema', 'erro', 'bug', 'urgente', 'solicitacao',
            'requisicao', 'status', 'atualizacao', 'informacao', 'duvida',
            'questao', 'processo', 'sistema', 'falha', 'ajuda', 'pendencia',
            'caso', 'ticket', 'prazo', 'entrega', 'projeto', 'tarefa',
            'documento', 'relatorio', 'analise', 'aprovacao', 'revisao'
        ]
        
        self.unproductive_keywords = [
            'natal', 'feliz', 'parabens', 'aniversario', 'festa', 'celebracao',
            'obrigado', 'agradecimento', 'cumprimento', 'saudacoes', 'oi', 'ola',
            'bom dia', 'boa tarde', 'boa noite', 'tchau', 'ate logo', 'valeu',
            'brigadao', 'vlw', 'abraco', 'beijo', 'felicidades', 'sucesso'
        ]

    def classify_email_basic(self, content):
        content_lower = content.lower()
        
        productive_score = sum(1 for keyword in self.productive_keywords 
                             if keyword in content_lower)
        unproductive_score = sum(1 for keyword in self.unproductive_keywords 
                               if keyword in content_lower)
        
        if productive_score > unproductive_score:
            return "Produtivo", productive_score / max(len(content_lower.split()), 1)
        elif unproductive_score > productive_score:
            return "Improdutivo", unproductive_score / max(len(content_lower.split()), 1)
        else:
            if len(content.split()) > 50:
                return "Produtivo", 0.5
            else:
                return "Improdutivo", 0.3

    def generate_response_template(self, classification):
        if classification == "Produtivo":
            return """Ola,

Recebemos sua mensagem e agradecemos o contato. Sua solicitacao foi registrada e sera analisada por nossa equipe.

Voce recebera um retorno em ate 24 horas uteis com as informacoes solicitadas ou proximos passos.

Caso seja urgente, entre em contato pelo telefone (11) 1234-5678.

Atenciosamente,
Equipe de Atendimento"""
        else:
            return """Ola!

Muito obrigado pela sua mensagem! 

Ficamos felizes em receber seu contato e retribuimos os sentimentos.

Um otimo dia para voce!

Abracos,
Equipe"""

classifier = EmailClassifier()

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/classify', methods=['POST'])
def classify_email():
    try:
        content = request.form.get('email_text', '').strip()
        
        if not content:
            return jsonify({'error': 'Nenhum conteudo fornecido para analise'}), 400
        
        classification, score = classifier.classify_email_basic(content)
        justification = f"Classificacao baseada em analise de palavras-chave (score: {score:.2f})"
        suggested_response = classifier.generate_response_template(classification)
        
        result = {
            'classification': classification,
            'justification': justification,
            'suggested_response': suggested_response,
            'content_preview': content[:200] + "..." if len(content) > 200 else content,
            'timestamp': datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        }
        
        logger.info(f"Email classificado como: {classification}")
        return jsonify(result)
        
    except Exception as e:
        logger.error(f"Erro na classificacao: {e}")
        return jsonify({'error': f'Erro interno: {str(e)}'}), 500

@app.route('/health')
def health_check():
    return jsonify({'status': 'healthy', 'timestamp': datetime.now().isoformat()})

if __name__ == '__main__':
    debug_mode = os.environ.get('FLASK_ENV') == 'development'
    port = int(os.environ.get('PORT', 5000))
    
    if debug_mode:
        print(f"Email Classifier AI iniciando na porta {port}")
        print("Acesse: http://localhost:5000")
    
    app.run(host='0.0.0.0', port=port, debug=debug_mode)