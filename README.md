# 🚀 Email Classifier AI

**Sistema inteligente de classificação de emails desenvolvido para o AutoU Challenge 2024**

Aplicação web que utiliza algoritmos de IA para classificar emails como "Produtivo" ou "Improdutivo" e gerar respostas automáticas personalizadas.

## 🌐 **Demo Online**

**🔗 URL:** https://projeto-2qoigqfnw-vinicius-projects-44098a71.vercel.app

*Acesse a aplicação funcionando na nuvem!*

---

## 🏃‍♂️ **COMO EXECUTAR O PROJETO - PASSO A PASSO**

### **📋 Pré-requisitos**

Antes de começar, certifique-se de ter instalado:

- **Python 3.11 ou superior** 
  - Download: https://python.org/downloads/
  - ⚠️ **IMPORTANTE**: Durante a instalação, marque "Add to PATH"
- **Git** (opcional, para clonar o repositório)

### **1️⃣ VERIFICAR INSTALAÇÃO**

Abra o **terminal do VS Code** (`Ctrl + Shift + \``) e execute:

```bash
# Verificar se Python está instalado
python --version
# Deve retornar: Python 3.11.x ou superior

# Verificar se pip está instalado
pip --version
```

### **2️⃣ NAVEGAR PARA O PROJETO**

```bash
# Se você já está na pasta do projeto, pule este passo
cd c:\Users\vinic\Documents\projeto

# Verificar se está na pasta correta
ls
# Deve mostrar: index.py, requirements.txt, templates/, static/, etc.
```

### **3️⃣ CRIAR AMBIENTE VIRTUAL (RECOMENDADO)**

```bash
# Criar ambiente virtual
python -m venv venv

# Ativar ambiente virtual (Windows)
venv\Scripts\activate

# ✅ Após ativar, deve aparecer (venv) no início da linha do terminal
```

### **4️⃣ INSTALAR DEPENDÊNCIAS**

```bash
# Instalar todas as dependências
pip install -r requirements.txt

# ✅ Deve instalar: Flask==2.3.3, gunicorn==21.2.0, Werkzeug==2.3.7
```

### **5️⃣ EXECUTAR A APLICAÇÃO**

```bash
# Iniciar o servidor local
python index.py

# ✅ Deve aparecer algo como:
# Email Classifier AI iniciando na porta 5000
# * Running on http://127.0.0.1:5000
```

### **6️⃣ ACESSAR NO NAVEGADOR**

Abra seu navegador e vá para:
```
http://localhost:5000
```

**🎉 PRONTO! A aplicação está funcionando!**

---

## 🛑 **SOLUÇÃO DE PROBLEMAS**

### **❌ Erro: "Python não encontrado"**
```bash
# Reinstalar Python e marcar "Add to PATH"
# Ou use:
py --version  # No Windows
```

### **❌ Erro: "pip não encontrado"**
```bash
python -m ensurepip --upgrade
```

### **❌ Erro: "Porta 5000 em uso"**
```bash
# Parar outros processos ou usar outra porta
set PORT=5001 && python index.py
```

### **❌ Erro: "Módulo não encontrado"**
```bash
# Reinstalar dependências
pip install -r requirements.txt --force-reinstall
```

---

## 🧪 **TESTANDO A APLICAÇÃO**

### **Teste 1: Email Produtivo**
Cole este texto e clique "Classificar Email":
```
Prezados,

Preciso de suporte urgente para resolver um problema técnico no sistema. 
Temos um deadline apertado para entregar o relatório mensal.

Atenciosamente,
João Silva
```
**Resultado esperado:** Classificado como "Produtivo" ✅

### **Teste 2: Email Improdutivo**
```
Oi pessoal!

Feliz aniversário para a Maria! 🎉
Desejo muito sucesso e felicidades.

Abraços,
Ana
```
**Resultado esperado:** Classificado como "Improdutivo" ⚠️

---

## ⚡ **COMANDOS ÚTEIS**

### **Parar a aplicação**
```bash
Ctrl + C  # No terminal onde está rodando
```

### **Desativar ambiente virtual**
```bash
deactivate
```

### **Reativar ambiente virtual**
```bash
venv\Scripts\activate  # Windows
```

### **Ver logs detalhados**
Edite `index.py` e mude para:
```python
app.run(host='0.0.0.0', port=port, debug=True)
```

---

## 🎯 **O QUE FAZ A APLICAÇÃO**

### **📧 Classificação Inteligente**
- Analisa emails usando algoritmo baseado em palavras-chave
- Classifica como "Produtivo" (requer ação) ou "Improdutivo" (social)
- Calcula score de confiança baseado na análise

### **🤖 Respostas Automáticas**
- Gera respostas apropriadas para cada tipo de email
- Respostas profissionais para emails produtivos
- Respostas calorosas para emails improdutivos

### **🎨 Interface Moderna**
- Design responsivo com Bootstrap 5
- Animações suaves em CSS3
- Funciona em desktop e mobile

---

## 🛠️ **TECNOLOGIAS UTILIZADAS**

### **Backend**
- **Python 3.11** - Linguagem principal
- **Flask 2.3.3** - Framework web
- **Algoritmo NLP** - Processamento de linguagem natural

### **Frontend**
- **HTML5** - Estrutura semântica
- **CSS3** - Animações e gradientes
- **JavaScript ES6+** - Interatividade
- **Bootstrap 5** - Design responsivo
- **Font Awesome** - Ícones

### **Deploy**
- **Vercel** - Hospedagem em nuvem
- **Gunicorn** - Servidor WSGI

---

## 📁 **ESTRUTURA DO PROJETO**

```
projeto/
├── index.py              # Aplicação Flask principal
├── requirements.txt      # Dependências Python
├── vercel.json          # Configuração de deploy
├── templates/           # Templates HTML
│   └── index.html       # Interface principal
├── static/              # Arquivos estáticos
│   ├── css/style.css    # Estilos personalizados
│   └── js/main.js       # Scripts JavaScript
├── README.md            # Este arquivo
└── INSTALACAO.md        # Guia detalhado de instalação
```

---

## 🔌 **API REST**

### **Classificar Email**
```bash
curl -X POST http://localhost:5000/classify \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "email_text=Preciso de suporte urgente"
```

### **Health Check**
```bash
curl http://localhost:5000/health
```

---

## 🏆 **PARA O AUTOU CHALLENGE**

**Nome do Projeto:** Email Classifier AI  
**Tecnologia:** Python Flask + Bootstrap 5  
**Plataforma:** Vercel  
**Deploy:** Automático via Git  
**URL:** https://projeto-2qoigqfnw-vinicius-projects-44098a71.vercel.app

### **Funcionalidades Implementadas:**
- ✅ Classificação automática de emails
- ✅ Interface moderna e responsiva  
- ✅ Respostas automáticas contextuais
- ✅ API REST funcional
- ✅ Deploy em produção
- ✅ Código limpo e documentado

---

## 📞 **SUPORTE**

Se encontrar problemas:

1. **Verifique os pré-requisitos** - Python 3.11+ instalado
2. **Certifique-se de estar na pasta correta** - `projeto/`
3. **Ative o ambiente virtual** - `venv\Scripts\activate`
4. **Reinstale as dependências** - `pip install -r requirements.txt --force-reinstall`
5. **Verifique se a porta 5000 está livre**

---

**🎯 Desenvolvido com ❤️ para o AutoU Challenge 2024**