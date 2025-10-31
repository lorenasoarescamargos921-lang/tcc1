document.addEventListener('DOMContentLoaded', function() {
    // Estado do chat
    let chatState = {
        currentDepartment: 'all',
        messages: [],
        isTyping: false,
        connectionStatus: 'online'
    };

    // Mensagens iniciais
    const initialMessages = [
        {
            id: 1,
            type: 'admin',
            text: 'Olá! Bem-vindo ao canal de comunicação com a diretoria escolar. Como podemos ajudá-lo hoje?',
            time: '10:00',
            department: 'all',
            status: 'delivered'
        },
        {
            id: 2,
            type: 'admin',
            text: 'Estamos aqui para esclarecer dúvidas, receber sugestões e ajudar no que for necessário.',
            time: '10:01',
            department: 'all',
            status: 'delivered'
        }
    ];

    // Inicializar o chat
    initChat();

    function initChat() {
        // Carregar mensagens iniciais
        chatState.messages = [...initialMessages];
        renderMessages();
        
        // Configurar event listeners
        setupEventListeners();
        
        // Configurar departamentos
        setupDepartments();
        
        // Simular status online
        updateConnectionStatus();
    }

    function setupEventListeners() {
        // Input de mensagem
        const messageInput = document.getElementById('messageInput');
        
        messageInput.addEventListener('input', function() {
            this.style.height = 'auto';
            this.style.height = (this.scrollHeight) + 'px';
        });

        messageInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendMessage();
            }
        });

        // Botão de enviar
        document.querySelector('.send-btn').addEventListener('click', sendMessage);

        // Fechar modal ao clicar fora
        window.addEventListener('click', function(event) {
            const modal = document.getElementById('confirmModal');
            if (event.target === modal) {
                closeModal();
            }
        });

        // Esconder emoji picker ao clicar fora
        document.addEventListener('click', function(event) {
            const emojiPicker = document.getElementById('emojiPicker');
            if (!event.target.closest('.input-btn') && !event.target.closest('.emoji-picker')) {
                emojiPicker.style.display = 'none';
            }
        });
    }

    function setupDepartments() {
        const departmentItems = document.querySelectorAll('.department-item');
        
        departmentItems.forEach(item => {
            item.addEventListener('click', function() {
                // Remover active de todos
                departmentItems.forEach(i => i.classList.remove('active'));
                // Adicionar active ao clicado
                this.classList.add('active');
                
                const department = this.dataset.department;
                chatState.currentDepartment = department;
                filterMessagesByDepartment(department);
            });
        });
    }

    function renderMessages() {
        const container = document.getElementById('messagesContainer');
        container.innerHTML = '';

        chatState.messages.forEach(message => {
            const messageElement = createMessageElement(message);
            container.appendChild(messageElement);
        });

        // Scroll para baixo
        scrollToBottom();
    }

    function createMessageElement(message) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${message.type}`;
        messageDiv.dataset.id = message.id;

        const avatar = document.createElement('div');
        avatar.className = 'message-avatar';
        avatar.textContent = message.type === 'user' ? '👤' : '🏫';

        const content = document.createElement('div');
        content.className = 'message-content';

        const text = document.createElement('div');
        text.className = 'message-text';
        text.textContent = message.text;

        const time = document.createElement('div');
        time.className = 'message-time';
        time.textContent = message.time;

        content.appendChild(text);
        content.appendChild(time);

        if (message.type === 'user') {
            const status = document.createElement('div');
            status.className = 'message-status';
            status.textContent = getStatusText(message.status);
            content.appendChild(status);
        }

        messageDiv.appendChild(avatar);
        messageDiv.appendChild(content);

        return messageDiv;
    }

    function getStatusText(status) {
        const statusMap = {
            'sending': 'Enviando...',
            'delivered': 'Entregue',
            'read': 'Lida'
        };
        return statusMap[status] || 'Enviando...';
    }

    function scrollToBottom() {
        const container = document.getElementById('messagesContainer');
        container.scrollTop = container.scrollHeight;
    }

    function sendMessage() {
        const input = document.getElementById('messageInput');
        const text = input.value.trim();

        if (!text) return;

        // Criar nova mensagem
        const newMessage = {
            id: Date.now(),
            type: 'user',
            text: text,
            time: getCurrentTime(),
            department: chatState.currentDepartment,
            status: 'sending'
        };

        // Adicionar à lista
        chatState.messages.push(newMessage);
        renderMessages();

        // Limpar input
        input.value = '';
        input.style.height = 'auto';

        // Simular envio
        simulateMessageSend(newMessage);

        // Simular resposta automática
        simulateAutoResponse();
    }

    function simulateMessageSend(message) {
        setTimeout(() => {
            const messageElement = document.querySelector(`.message[data-id="${message.id}"]`);
            if (messageElement) {
                const statusElement = messageElement.querySelector('.message-status');
                if (statusElement) {
                    statusElement.textContent = 'Entregue';
                }
            }
        }, 1000);
    }

    function simulateAutoResponse() {
        // Mostrar typing indicator
        showTypingIndicator();

        setTimeout(() => {
            hideTypingIndicator();

            const responses = [
                "Obrigado pela sua mensagem. Vamos analisar sua solicitação.",
                "Entendido! Nossa equipe entrará em contato em breve.",
                "Recebemos sua mensagem. Em que mais podemos ajudar?",
                "Agradecemos pelo contato. Estamos processando sua solicitação.",
                "Mensagem recebida com sucesso! Retornaremos em breve."
            ];

            const randomResponse = responses[Math.floor(Math.random() * responses.length)];

            const responseMessage = {
                id: Date.now() + 1,
                type: 'admin',
                text: randomResponse,
                time: getCurrentTime(),
                department: chatState.currentDepartment,
                status: 'delivered'
            };

            chatState.messages.push(responseMessage);
            renderMessages();
        }, 2000 + Math.random() * 2000);
    }

    function showTypingIndicator() {
        chatState.isTyping = true;
        const indicator = document.getElementById('typingIndicator');
        indicator.style.display = 'flex';
        scrollToBottom();
    }

    function hideTypingIndicator() {
        chatState.isTyping = false;
        const indicator = document.getElementById('typingIndicator');
        indicator.style.display = 'none';
    }

    function getCurrentTime() {
        const now = new Date();
        return now.getHours().toString().padStart(2, '0') + ':' + 
               now.getMinutes().toString().padStart(2, '0');
    }

    function filterMessagesByDepartment(department) {
        const messages = document.querySelectorAll('.message');
        
        messages.forEach(message => {
            if (department === 'all') {
                message.style.display = 'flex';
            } else {
                const messageDept = message.dataset.department;
                message.style.display = messageDept === department ? 'flex' : 'none';
            }
        });
    }

    function updateConnectionStatus() {
        const statusElement = document.getElementById('connectionStatus');
        statusElement.textContent = chatState.connectionStatus;
        statusElement.style.color = chatState.connectionStatus === 'online' ? '#00cc66' : '#ff4444';
    }

    // Funções globais
    window.toggleEmojis = function() {
        const picker = document.getElementById('emojiPicker');
        picker.style.display = picker.style.display === 'block' ? 'none' : 'block';
    };

    window.addEmoji = function(emoji) {
        const input = document.getElementById('messageInput');
        input.value += emoji;
        input.focus();
    };

    window.attachFile = function() {
        alert('Em uma implementação real, isso abriria um seletor de arquivos para anexar documentos.');
    };

    window.showQuickOptions = function() {
        alert('Opções rápidas: Agendar reunião, Solicitar documento, etc.');
    };

    window.sendQuickMessage = function(type) {
        const messages = {
            'agendamento': 'Gostaria de agendar uma reunião com a diretoria.',
            'documento': 'Preciso solicitar um documento escolar.',
            'duvida': 'Tenho uma dúvida que gostaria de esclarecer.'
        };

        const input = document.getElementById('messageInput');
        input.value = messages[type] || 'Mensagem rápida';
        sendMessage();
    };

    window.toggleTheme = function() {
        alert('Alternando entre temas claro/escuro...');
        // Implementação real alternaria as variáveis CSS
    };

    window.clearChat = function() {
        showConfirmModal('Tem certeza que deseja limpar todo o histórico do chat?', () => {
            chatState.messages = [...initialMessages];
            renderMessages();
        });
    };

    window.exportChat = function() {
        alert('Exportando histórico do chat...');
        // Em implementação real, geraria um arquivo com o histórico
    };

    window.showConfirmModal = function(message, callback) {
        document.getElementById('confirmMessage').textContent = message;
        document.getElementById('confirmModal').style.display = 'block';
        window.confirmAction = callback;
    };

    window.confirmAction = function() {
        // Será sobrescrito quando showConfirmModal for chamado
    };

    window.closeModal = function() {
        document.getElementById('confirmModal').style.display = 'none';
    };
});