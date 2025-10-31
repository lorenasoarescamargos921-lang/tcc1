// CONFIGURAÇÃO DO SUPABASE (mesma do login)
const SUPABASE_URL = 'https://caadqubmelbbdnzdmqpf.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNhYWRxdWJtZWxiYmRuemRtcXBmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA1NTA3NzQsImV4cCI6MjA3NjEyNjc3NH0.cRAyA5tWHbMTnhHRMBk9O0vK-rYeBGi5tLL09gHomxU';

const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

document.addEventListener('DOMContentLoaded', function() {
    const dayButtons = document.querySelectorAll('.day-btn');
    
    // Carregar grade horária do banco
    carregarGradeHoraria();
    
    dayButtons.forEach(button => {
        button.addEventListener('click', function() {
            const day = this.getAttribute('data-day');
            
            // Remove active de todos os botões
            dayButtons.forEach(btn => btn.classList.remove('active'));
            
            // Remove active de todos os dias
            document.querySelectorAll('.schedule-day').forEach(dayEl => {
                dayEl.classList.remove('active');
            });
            
            // Adiciona active ao botão clicado
            this.classList.add('active');
            
            // Mostra o dia correspondente
            document.getElementById(day).classList.add('active');
        });
    });
    
    // Destacar aula atual
    highlightCurrentClass();
});

async function carregarGradeHoraria() {
    const aluno = JSON.parse(localStorage.getItem('alunoLogado'));
    if (!aluno || !aluno.turma_id) {
        console.log('Aluno não logado ou sem turma definida');
        return;
    }

    try {
        const { data: grade, error } = await supabase
            .from('grade_horaria')
            .select(`
                *,
                materias (
                    nome,
                    professores (nome)
                )
            `)
            .eq('turma_id', aluno.turma_id)
            .order('dia_semana')
            .order('horario_inicio');

        if (error) throw error;

        // Preencher a grade com dados reais
        preencherGradeHoraria(grade);
        
    } catch (error) {
        console.error('❌ Erro ao carregar grade horária:', error);
        // Manter dados de exemplo se der erro
        highlightCurrentClass();
    }
}

function preencherGradeHoraria(grade) {
    const dias = {
        'segunda': 'segunda',
        'terca': 'terca', 
        'quarta': 'quarta',
        'quinta': 'quinta',
        'sexta': 'sexta'
    };

    // Limpar grades existentes
    Object.values(dias).forEach(dia => {
        const container = document.getElementById(dia);
        if (container) {
            container.innerHTML = '';
        }
    });

    // Preencher com dados reais
    grade.forEach(aula => {
        const dia = aula.dia_semana;
        const container = document.getElementById(dia);
        
        if (container) {
            const aulaElement = document.createElement('div');
            aulaElement.className = 'class-item';
            aulaElement.innerHTML = `
                <div class="time">${formatarHora(aula.horario_inicio)} - ${formatarHora(aula.horario_fim)}</div>
                <div class="subject">${aula.materias.nome}</div>
                <div class="teacher">Prof: ${aula.materias.professores?.nome || '--'}</div>
                <div class="classroom">Sala: ${aula.sala}</div>
            `;
            
            container.appendChild(aulaElement);
        }
    });

    // Destacar aula atual
    highlightCurrentClass();
}

function formatarHora(hora) {
    if (!hora) return '--:--';
    return hora.substring(0, 5); // Formata "07:30:00" para "07:30"
}

function highlightCurrentClass() {
    const now = new Date();
    const currentTime = now.getHours() * 60 + now.getMinutes();
    const currentDay = now.getDay();
    
    // Só destacar se for dia de semana (1-5)
    if (currentDay >= 1 && currentDay <= 5) {
        const days = ['', 'segunda', 'terca', 'quarta', 'quinta', 'sexta'];
        const today = days[currentDay];
        
        // Ativa o dia atual
        const todayButton = document.querySelector(`.day-btn[data-day="${today}"]`);
        if (todayButton) {
            todayButton.click();
        }
        
        // Procura a aula atual
        const todayClasses = document.querySelectorAll(`#${today} .class-item`);
        
        todayClasses.forEach(classItem => {
            const timeText = classItem.querySelector('.time').textContent;
            const [startTime, endTime] = timeText.split(' - ');
            
            const startMinutes = timeToMinutes(startTime);
            const endMinutes = timeToMinutes(endTime);
            
            if (currentTime >= startMinutes && currentTime <= endMinutes) {
                classItem.style.background = 'rgba(255, 209, 102, 0.3)';
                classItem.style.borderColor = '#ffed4e';
                classItem.style.boxShadow = '0 0 10px rgba(255, 209, 102, 0.5)';
            }
        });
    }
}

function timeToMinutes(time) {
    if (!time) return 0;
    const [hours, minutes] = time.split(':').map(Number);
    return hours * 60 + minutes;
}