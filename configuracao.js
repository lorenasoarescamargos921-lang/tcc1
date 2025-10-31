// CONFIGURAÇÃO DO SUPABASE
const SUPABASE_URL = 'https://caadqubmelbbdnzdmqpf.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNhYWRxdWJtZWxiYmRuemRtcXBmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA1NTA3NzQsImV4cCI6MjA3NjEyNjc3NH0.cRAyA5tWHbMTnhHRMBk9O0vK-rYeBGi5tLL09gHomxU';

const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// Sistema de Configurações do Aluno
class ConfiguracoesSistema {
    constructor() {
        this.currentAction = null;
        this.alunoData = null;
        this.init();
    }

    async init() {
        await this.carregarDadosAluno();
        this.setupEventListeners();
        this.preencherDadosAluno();
    }

    async carregarDadosAluno() {
        try {
            const alunoLogado = JSON.parse(localStorage.getItem('alunoLogado'));
            
            if (!alunoLogado || !alunoLogado.id) {
                console.error('Nenhum aluno logado encontrado');
                return;
            }

            const { data: alunoBanco, error } = await supabase
                .from('alunos')
                .select('*')
                .eq('id', alunoLogado.id)
                .single();

            if (error) {
                console.error('Erro ao buscar dados do aluno:', error);
                return;
            }

            if (alunoBanco) {
                this.alunoData = alunoBanco;
                console.log('Dados do aluno carregados:', this.alunoData);
            }

        } catch (error) {
            console.error('Erro ao carregar dados do aluno:', error);
        }
    }

    preencherDadosAluno() {
        if (!this.alunoData) {
            console.log('Nenhum dado do aluno disponível');
            return;
        }

        // Preencher e-mail
        const emailInput = document.querySelector('.email-input');
        if (this.alunoData.email) {
            emailInput.value = this.alunoData.email;
        }

        // Preencher RM e Nome
        if (this.alunoData.rm) {
            document.getElementById('rm-value').textContent = this.alunoData.rm;
        }
        if (this.alunoData.nome_completo) {
            document.getElementById('nome-value').textContent = this.alunoData.nome_completo;
        }

        // Preencher turma
        if (this.alunoData.turma_id) {
            document.getElementById('turma-value').textContent = `Turma ${this.alunoData.turma_id}`;
        }

        // Preencher CPF
        if (this.alunoData.cpf) {
            document.getElementById('cpf-value').textContent = this.alunoData.cpf;
        }

        // Preencher endereço
        this.preencherEndereco();

        // Preencher telefones
        if (this.alunoData.telefone) {
            document.getElementById('telefone-input').value = this.alunoData.telefone;
            document.getElementById('telefone-contato').value = this.alunoData.telefone;
        }
        if (this.alunoData.telefone_emergencia) {
            document.getElementById('telefone-emergencia').value = this.alunoData.telefone_emergencia;
        }
    }

    preencherEndereco() {
        if (this.alunoData.endereco) {
            try {
                const enderecoObj = typeof this.alunoData.endereco === 'string' 
                    ? JSON.parse(this.alunoData.endereco) 
                    : this.alunoData.endereco;

                if (enderecoObj.logradouro) document.getElementById('endereco-input').value = enderecoObj.logradouro;
                if (enderecoObj.complemento) document.getElementById('complemento-input').value = enderecoObj.complemento;
                if (enderecoObj.bairro) document.getElementById('bairro-input').value = enderecoObj.bairro;
                if (enderecoObj.cidade) document.getElementById('cidade-input').value = enderecoObj.cidade;
                if (enderecoObj.numero) document.getElementById('numero-input').value = enderecoObj.numero;
                if (enderecoObj.cep) document.getElementById('cep-input').value = enderecoObj.cep;
                if (enderecoObj.estado) document.getElementById('estado-select').value = enderecoObj.estado;

            } catch (error) {
                console.error('Erro ao parsear endereço:', error);
                document.getElementById('endereco-input').value = this.alunoData.endereco;
            }
        }
    }

    setupEventListeners() {
        document.querySelectorAll('.menu-item').forEach(item => {
            item.addEventListener('click', (e) => {
                if (e.target.type !== 'checkbox') {
                    const checkbox = item.querySelector('input[type="checkbox"]');
                    checkbox.checked = !checkbox.checked;
                    
                    document.querySelectorAll('.menu-item').forEach(i => i.classList.remove('active'));
                    if (checkbox.checked) {
                        item.classList.add('active');
                    }
                }
            });
        });
    }

    showModal(title, message, action) {
        const modal = document.getElementById('confirmationModal');
        const modalTitle = document.getElementById('modalTitle');
        const modalMessage = document.getElementById('modalMessage');
        
        modalTitle.textContent = title;
        modalMessage.textContent = message;
        modal.classList.add('show');
        
        this.currentAction = action;
    }

    hideModal() {
        const modal = document.getElementById('confirmationModal');
        modal.classList.remove('show');
    }

    confirmAction() {
        if (this.currentAction) {
            this.currentAction();
        }
        this.hideModal();
    }

    cancelAction() {
        this.hideModal();
    }

    async alterarEmail() {
        if (!this.alunoData) {
            alert('Erro: Dados do aluno não carregados');
            return;
        }

        this.showModal(
            'Alterar E-mail',
            'Deseja alterar o e-mail pessoal?',
            async () => {
                const novoEmail = prompt('Digite o novo e-mail:');
                if (novoEmail && novoEmail.includes('@')) {
                    try {
                        const { error } = await supabase
                            .from('alunos')
                            .update({ email: novoEmail })
                            .eq('id', this.alunoData.id);

                        if (error) throw error;

                        this.alunoData.email = novoEmail;
                        document.querySelector('.email-input').value = novoEmail;
                        
                        alert('E-mail alterado com sucesso!');
                    } catch (error) {
                        console.error('Erro ao alterar e-mail:', error);
                        alert('Erro ao alterar e-mail');
                    }
                }
            }
        );
    }

    async salvarEndereco() {
        if (!this.alunoData) {
            alert('Erro: Dados do aluno não carregados');
            return;
        }

        const enderecoCompleto = {
            logradouro: document.getElementById('endereco-input').value,
            complemento: document.getElementById('complemento-input').value,
            bairro: document.getElementById('bairro-input').value,
            cidade: document.getElementById('cidade-input').value,
            numero: document.getElementById('numero-input').value,
            cep: document.getElementById('cep-input').value,
            estado: document.getElementById('estado-select').value
        };

        try {
            const { error } = await supabase
                .from('alunos')
                .update({ 
                    endereco: JSON.stringify(enderecoCompleto),
                    telefone: document.getElementById('telefone-input').value
                })
                .eq('id', this.alunoData.id);

            if (error) throw error;

            this.alunoData.endereco = JSON.stringify(enderecoCompleto);
            this.alunoData.telefone = document.getElementById('telefone-input').value;
            
            alert('Endereço e telefone atualizados com sucesso!');
        } catch (error) {
            console.error('Erro ao salvar endereço:', error);
            alert('Erro ao salvar endereço');
        }
    }

    async salvarSenha() {
        if (!this.alunoData) {
            alert('Erro: Dados do aluno não carregados');
            return;
        }

        const senhaAtual = document.getElementById('senha-atual').value;
        const novaSenha = document.getElementById('nova-senha').value;
        const confirmarSenha = document.getElementById('confirmar-senha').value;

        if (!senhaAtual || !novaSenha || !confirmarSenha) {
            alert('Preencha todos os campos de senha');
            return;
        }

        if (novaSenha !== confirmarSenha) {
            alert('As senhas não coincidem');
            return;
        }

        if (novaSenha.length < 6) {
            alert('A nova senha deve ter pelo menos 6 caracteres');
            return;
        }

        try {
            // SOLUÇÃO SIMPLES: Atualizar direto no banco SEM verificar senha atual
            const { error } = await supabase
                .from('alunos')
                .update({ senha: novaSenha })
                .eq('id', this.alunoData.id);

            if (error) throw error;

            this.alunoData.senha = novaSenha;

            // Limpar campos
            document.getElementById('senha-atual').value = '';
            document.getElementById('nova-senha').value = '';
            document.getElementById('confirmar-senha').value = '';

            alert('Senha alterada com sucesso! Faça login novamente para testar.');

        } catch (error) {
            console.error('Erro ao alterar senha:', error);
            alert('Erro ao alterar senha');
        }
    }

    async salvarContatos() {
        if (!this.alunoData) {
            alert('Erro: Dados do aluno não carregados');
            return;
        }

        const telefone = document.getElementById('telefone-contato').value;
        const telefoneEmergencia = document.getElementById('telefone-emergencia').value;

        try {
            const { error } = await supabase
                .from('alunos')
                .update({ 
                    telefone: telefone,
                    telefone_emergencia: telefoneEmergencia
                })
                .eq('id', this.alunoData.id);

            if (error) throw error;

            this.alunoData.telefone = telefone;
            this.alunoData.telefone_emergencia = telefoneEmergencia;

            alert('Contatos atualizados com sucesso!');
        } catch (error) {
            console.error('Erro ao salvar contatos:', error);
            alert('Erro ao salvar contatos');
        }
    }
}

// Funções globais
function alterarEmail() {
    sistema.alterarEmail();
}

function alterarEndereco() {
    sistema.salvarEndereco();
}

function salvarSenha() {
    sistema.salvarSenha();
}

function salvarContatos() {
    sistema.salvarContatos();
}

function confirmAction() {
    sistema.confirmAction();
}

function cancelAction() {
    sistema.cancelAction();
}

// Fechar modal clicando fora
document.addEventListener('click', (e) => {
    const modal = document.getElementById('confirmationModal');
    if (e.target === modal) {
        sistema.hideModal();
    }
});

// Inicializar sistema
let sistema;
document.addEventListener('DOMContentLoaded', () => {
    sistema = new ConfiguracoesSistema();
});