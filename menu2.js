// CONFIGURAÇÃO DO SUPABASE
const SUPABASE_URL = 'https://caadqubmelbbdnzdmqpf.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNhYWRxdWJtZWxiYmRuemRtcXBmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA1NTA3NzQsImV4cCI6MjA3NjEyNjc3NH0.cRAyA5tWHbMTnhHRMBk9O0vK-rYeBGi5tLL09gHomxU';

const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

console.log('🚀 Sistema InfoMorita iniciado!');

document.addEventListener('DOMContentLoaded', function() {
    console.log('✅ DOM Carregado - Configurando eventos...');
    
    // ===== SISTEMA DE NAVEGAÇÃO ENTRE ABAS =====
    const menuItems = document.querySelectorAll('.menu-item');
    const tabContents = document.querySelectorAll('.tab-content');
    
    menuItems.forEach(item => {
        item.addEventListener('click', function() {
            menuItems.forEach(i => i.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            this.classList.add('active');
            const tabId = this.getAttribute('data-tab');
            document.getElementById(tabId).classList.add('active');
        });
    });
    
    if (menuItems.length > 0) {
        menuItems[0].click();
    }

    // ===== SISTEMA DE CADASTRO =====
    const registerToggle = document.getElementById('registerToggle');
    const registerForm = document.getElementById('registerForm');
    const cancelRegister = document.getElementById('cancelRegister');
    
    if (registerToggle && registerForm) {
        registerToggle.addEventListener('click', function() {
            const isVisible = registerForm.style.display === 'block';
            registerForm.style.display = isVisible ? 'none' : 'block';
            registerToggle.classList.toggle('active', !isVisible);
        });
        
        if (cancelRegister) {
            cancelRegister.addEventListener('click', function() {
                registerForm.style.display = 'none';
                registerToggle.classList.remove('active');
            });
        }
    }

    // ===== INICIALIZAR LABELS =====
    function initializeInputLabels() {
        const inputs = document.querySelectorAll('input, select, textarea');
        
        inputs.forEach(input => {
            if (input.value) input.classList.add('filled');
            
            input.addEventListener('input', function() {
                this.classList.toggle('filled', !!this.value);
            });
            
            input.addEventListener('focus', function() {
                this.classList.add('filled');
            });
        });
        
        // Máscaras
        const cpfInput = document.getElementById('cpf');
        if (cpfInput) {
            cpfInput.addEventListener('input', function(e) {
                let value = e.target.value.replace(/\D/g, '');
                if (value.length <= 11) {
                    value = value.replace(/(\d{3})(\d)/, '$1.$2')
                                 .replace(/(\d{3})(\d)/, '$1.$2')
                                 .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
                }
                e.target.value = value;
            });
        }
        
        const phoneInput = document.getElementById('phone');
        if (phoneInput) {
            phoneInput.addEventListener('input', function(e) {
                let value = e.target.value.replace(/\D/g, '');
                if (value.length === 11) {
                    value = value.replace(/(\d{2})(\d)/, '($1) $2')
                                 .replace(/(\d{5})(\d)/, '$1-$2');
                } else if (value.length === 10) {
                    value = value.replace(/(\d{2})(\d)/, '($1) $2')
                                 .replace(/(\d{4})(\d)/, '$1-$2');
                }
                e.target.value = value;
            });
        }
        
        const emergencyPhoneInput = document.getElementById('emergencyPhone');
        if (emergencyPhoneInput) {
            emergencyPhoneInput.addEventListener('input', function(e) {
                let value = e.target.value.replace(/\D/g, '');
                if (value.length === 11) {
                    value = value.replace(/(\d{2})(\d)/, '($1) $2')
                                 .replace(/(\d{5})(\d)/, '$1-$2');
                } else if (value.length === 10) {
                    value = value.replace(/(\d{2})(\d)/, '($1) $2')
                                 .replace(/(\d{4})(\d)/, '$1-$2');
                }
                e.target.value = value;
            });
        }
    }

    initializeInputLabels();

    // ===== LOGIN ALTERNATIVO - BUSCA LIVRE =====
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            console.log('🔐 Tentando método alternativo...');
            
            const rm = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            
            if (!rm || !password) {
                showMessage('Preencha todos os campos!', 'error');
                return;
            }
            
            const submitButton = this.querySelector('button');
            const originalText = submitButton.innerHTML;
            submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Verificando...';
            submitButton.disabled = true;
            
            try {
                // ✅ BUSCA TODOS OS ALUNOS (SEM FILTRO EXATO)
                console.log('🔍 Buscando todos os alunos...');
                const { data: alunos, error: alunosError } = await supabase
                    .from('alunos')
                    .select('*');
                
                if (alunosError) {
                    console.error('❌ Erro geral:', alunosError);
                    throw new Error('Erro ao acessar o sistema');
                }
                
                console.log('📊 Total de alunos:', alunos.length);
                
                // ✅ PROCURA O RM MANUALMENTE
                const alunoEncontrado = alunos.find(aluno => {
                    console.log('Comparando:', aluno.rm, 'com', rm, '->', aluno.rm == rm);
                    return aluno.rm == rm;
                });
                
                console.log('🎯 Aluno encontrado:', alunoEncontrado);
                
                if (!alunoEncontrado) {
                    throw new Error('RM não encontrado');
                }
                
                // ✅ VERIFICA SENHA
                if (alunoEncontrado.senha !== password) {
                    throw new Error('Senha incorreta');
                }
                
                console.log('✅ Login bem-sucedido:', alunoEncontrado.nome_completo);
                showMessage(`Bem-vindo, ${alunoEncontrado.nome_completo}!`, 'success');
                submitButton.innerHTML = '<i class="fas fa-check"></i> Sucesso!';
                
                localStorage.setItem('alunoLogado', JSON.stringify({
                    id: alunoEncontrado.id,
                    nome: alunoEncontrado.nome_completo,
                    rm: alunoEncontrado.rm,
                    email: alunoEncontrado.email,
                    telefone: alunoEncontrado.telefone
                }));
                
                setTimeout(() => {
                    window.location.href = 'principal.html';
                }, 1500);
                
            } catch (error) {
                console.error('❌ Erro login:', error);
                submitButton.innerHTML = originalText;
                submitButton.disabled = false;
                showMessage(error.message, 'error');
            }
        });
    }

    // ===== CADASTRO DE ALUNOS =====
    const studentRegisterForm = document.getElementById('studentRegisterForm');
    if (studentRegisterForm) {
        studentRegisterForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            console.log('📝 Iniciando cadastro de aluno...');
            
            const submitButton = this.querySelector('button[type="submit"]');
            const originalText = submitButton.innerHTML;
            submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Cadastrando...';
            submitButton.disabled = true;
            
            try {
                // Coletar dados do formulário
                const alunoData = {
                    rm: document.getElementById('rm').value,
                    senha: document.getElementById('registerPassword').value,
                    nome_completo: document.getElementById('fullName').value,
                    email: document.getElementById('email').value,
                    telefone: document.getElementById('phone').value,
                    cpf: document.getElementById('cpf').value,
                    data_nascimento: document.getElementById('birthDate').value,
                    turma_id: document.getElementById('turma').value,
                    responsavel: document.getElementById('responsibleName').value,
                    telefone_emergencia: document.getElementById('emergencyPhone').value,
                    endereco: document.getElementById('address').value,
                    alergias: document.getElementById('allergies').value,
                    medicamentos: document.getElementById('medications').value,
                    created_at: new Date().toISOString()
                };
                
                // Validar campos obrigatórios
                if (!alunoData.rm || !alunoData.senha || !alunoData.nome_completo || !alunoData.email || !alunoData.turma_id) {
                    throw new Error('Preencha todos os campos obrigatórios!');
                }
                
                // Verificar se RM já existe
                const { data: rmExistente, error: rmError } = await supabase
                    .from('alunos')
                    .select('rm')
                    .eq('rm', alunoData.rm);
                
                if (rmError) throw new Error('Erro ao verificar RM');
                if (rmExistente && rmExistente.length > 0) {
                    throw new Error('RM já cadastrado no sistema!');
                }
                
                // Inserir no banco de dados
                const { data, error } = await supabase
                    .from('alunos')
                    .insert([alunoData]);
                
                if (error) throw error;
                
                console.log('✅ Aluno cadastrado com sucesso:', data);
                showMessage('Aluno cadastrado com sucesso!', 'success');
                submitButton.innerHTML = '<i class="fas fa-check"></i> Cadastrado!';
                
                // Limpar formulário
                studentRegisterForm.reset();
                initializeInputLabels();
                
                setTimeout(() => {
                    registerForm.style.display = 'none';
                    registerToggle.classList.remove('active');
                    submitButton.innerHTML = originalText;
                    submitButton.disabled = false;
                }, 2000);
                
            } catch (error) {
                console.error('❌ Erro no cadastro:', error);
                submitButton.innerHTML = originalText;
                submitButton.disabled = false;
                showMessage(error.message, 'error');
            }
        });
    }

    // ===== INTERATIVIDADE DOS CURSOS =====
    const courseCards = document.querySelectorAll('.course-card');
    courseCards.forEach(card => {
        // Efeito de brilho ao passar o mouse
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const glows = this.querySelector('.card-glows');
            if (glows) {
                glows.style.setProperty('--x', `${x}px`);
                glows.style.setProperty('--y', `${y}px`);
            }
        });
        
        // Click nos cards de curso
        card.addEventListener('click', function() {
            const course = this.getAttribute('data-course');
            console.log(`🎓 Curso selecionado: ${course}`);
            
            let courseInfo = '';
            switch(course) {
                case 'automation':
                    courseInfo = 'Automação Industrial: Curso técnico com foco em robótica, CLPs, sistemas automatizados e Indústria 4.0. Duração: 3 anos.';
                    break;
                case 'electronics':
                    courseInfo = 'Eletrônica: Formação em circuitos eletrônicos, sistemas embarcados, manutenção e projetos eletrônicos. Duração: 3 anos.';
                    break;
                case 'administration':
                    courseInfo = 'Administração: Desenvolvimento de habilidades em gestão, empreendedorismo, marketing e finanças. Duração: 3 anos.';
                    break;
            }
            
            showMessage(`📚 ${courseInfo}`, 'info');
        });
        
        // Click nos botões "Saiba Mais"
        const courseButton = card.querySelector('.course-button');
        if (courseButton) {
            courseButton.addEventListener('click', function(e) {
                e.stopPropagation(); // Evita que o evento do card seja acionado
                const course = card.getAttribute('data-course');
                
                let details = '';
                switch(course) {
                    case 'automation':
                        details = '🔧 <strong>Automação Industrial</strong><br>• Robótica Industrial<br>• CLPs e SCADA<br>• Sistemas Pneumáticos<br>• IoT Industrial<br>• Manutenção 4.0';
                        break;
                    case 'electronics':
                        details = '⚡ <strong>Eletrônica</strong><br>• Circuitos Digitais<br>• Microcontroladores<br>• Sistemas Embarcados<br>• Projetos Eletrônicos<br>• Manutenção Eletrônica';
                        break;
                    case 'administration':
                        details = '📊 <strong>Administração</strong><br>• Gestão Empresarial<br>• Marketing Digital<br>• Finanças<br>• Recursos Humanos<br>• Empreendedorismo';
                        break;
                }
                
                showMessage(details, 'info');
            });
        }
    });

    // ===== INTERATIVIDADE DA TIMELINE =====
    const timelineEvents = document.querySelectorAll('.timeline-event');
    timelineEvents.forEach(event => {
        event.addEventListener('click', function() {
            const year = this.getAttribute('data-event');
            console.log(`📅 Evento histórico: ${year}`);
            
            let eventDetails = '';
            switch(year) {
                case '1995':
                    eventDetails = '🏫 <strong>1995 - Fundação</strong><br>Início das atividades da Etec Takashi Morita com foco em educação técnica de qualidade.';
                    break;
                case '2008':
                    eventDetails = '🔬 <strong>2008 - Expansão Tecnológica</strong><br>Inauguração dos laboratórios de automação e eletrônica, tornando-se referência regional.';
                    break;
                case '2023':
                    eventDetails = '🤖 <strong>2023 - Inovação Digital</strong><br>Implementação de tecnologias avançadas como IA e Realidade Aumentada nos cursos.';
                    break;
            }
            
            showMessage(eventDetails, 'info');
        });
    });

    // ===== FUNÇÃO DE MENSAGENS =====
    function showMessage(message, type = 'info') {
        const existing = document.querySelector('.message-popup');
        if (existing) existing.remove();
        
        const messageDiv = document.createElement('div');
        messageDiv.className = `message-popup ${type}`;
        
        let icon = 'info';
        if (type === 'success') icon = 'check';
        if (type === 'error') icon = 'exclamation-triangle';
        
        messageDiv.innerHTML = `
            <i class="fas fa-${icon}"></i>
            <span>${message}</span>
        `;
        
        messageDiv.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
            color: white;
            padding: 15px 20px;
            border-radius: 8px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.3);
            z-index: 10000;
            display: flex;
            align-items: center;
            gap: 10px;
            animation: slideInRight 0.3s ease;
            max-width: 400px;
            word-wrap: break-word;
        `;
        
        document.body.appendChild(messageDiv);
        
        setTimeout(() => {
            messageDiv.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => messageDiv.remove(), 300);
        }, 5000);
    }

    // CSS para animações
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOutRight {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
    `;
    document.head.appendChild(style);

    console.log('🎯 Sistema totalmente configurado!');
});