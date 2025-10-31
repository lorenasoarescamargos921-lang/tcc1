document.addEventListener('DOMContentLoaded', function() {
    // Dados de frequência e faltas
    const frequenciaData = {
        aluno: {
            nome: "Carlos Eduardo Santos",
            matricula: "202411234568",
            turma: "2º Ano B - Ensino Médio",
            periodo: "1º Bimestre"
        },
        materias: [
            {
                nome: "Matemática",
                professor: "Carlos Eduardo Santos",
                faltas: 12,
                aulasTotais: 40,
                limiteFaltas: 10,
                status: "critical"
            },
            {
                nome: "Português",
                professor: "Ana Paula Rodrigues",
                faltas: 8,
                aulasTotais: 40,
                limiteFaltas: 10,
                status: "warning"
            },
            {
                nome: "História",
                professor: "Roberto Almeida",
                faltas: 4,
                aulasTotais: 40,
                limiteFaltas: 10,
                status: "good"
            },
            {
                nome: "Geografia",
                professor: "Fernanda Costa",
                faltas: 6,
                aulasTotais: 40,
                limiteFaltas: 10,
                status: "good"
            },
            {
                nome: "Física",
                professor: "Ricardo Oliveira",
                faltas: 15,
                aulasTotais: 40,
                limiteFaltas: 10,
                status: "critical"
            },
            {
                nome: "Química",
                professor: "Patrícia Lima",
                faltas: 7,
                aulasTotais: 40,
                limiteFaltas: 10,
                status: "warning"
            },
            {
                nome: "Biologia",
                professor: "Juliana Martins",
                faltas: 3,
                aulasTotais: 40,
                limiteFaltas: 10,
                status: "good"
            },
            {
                nome: "Inglês",
                professor: "Michael Johnson",
                faltas: 5,
                aulasTotais: 40,
                limiteFaltas: 10,
                status: "good"
            },
            {
                nome: "Educação Física",
                professor: "Sérgio Ramos",
                faltas: 2,
                aulasTotais: 40,
                limiteFaltas: 10,
                status: "good"
            },
            {
                nome: "Artes",
                professor: "Carla Mendes",
                faltas: 9,
                aulasTotais: 40,
                limiteFaltas: 10,
                status: "warning"
            },
            {
                nome: "Filosofia",
                professor: "Marcos Antônio",
                faltas: 11,
                aulasTotais: 40,
                limiteFaltas: 10,
                status: "critical"
            },
            {
                nome: "Sociologia",
                professor: "Luciana Freitas",
                faltas: 4,
                aulasTotais: 40,
                limiteFaltas: 10,
                status: "good"
            },
            {
                nome: "Programação",
                professor: "André Silva",
                faltas: 6,
                aulasTotais: 40,
                limiteFaltas: 10,
                status: "good"
            },
            {
                nome: "Empreendedorismo",
                professor: "Mariana Costa",
                faltas: 8,
                aulasTotais: 40,
                limiteFaltas: 10,
                status: "warning"
            }
        ]
    };

    // Inicializar a página
    initFrequencia();

    function initFrequencia() {
        // Preencher dados do aluno
        document.getElementById('studentName').textContent = frequenciaData.aluno.nome;
        document.getElementById('studentId').textContent = frequenciaData.aluno.matricula;
        document.getElementById('studentClass').textContent = frequenciaData.aluno.turma;
        document.getElementById('academicPeriod').textContent = frequenciaData.aluno.periodo;
        
        // Calcular totais
        calcularTotais();
        
        // Preencher cards das matérias
        preencherMateriasGrid();
        
        // Preencher tabela detalhada
        preencherTabelaFaltas();
        
        // Criar alertas
        criarAlertas();
        
        // Configurar data de atualização
        document.getElementById('updateDate').textContent = new Date().toLocaleDateString('pt-BR');
        
        // Configurar eventos
        configurarEventos();
    }

    function calcularTotais() {
        const totalFaltas = frequenciaData.materias.reduce((acc, materia) => acc + materia.faltas, 0);
        const totalAulas = frequenciaData.materias.reduce((acc, materia) => acc + materia.aulasTotais, 0);
        const frequenciaGeral = ((totalAulas - totalFaltas) / totalAulas * 100).toFixed(0);
        
        const materiasCriticas = frequenciaData.materias.filter(m => m.status === 'critical').length;
        const limiteRestante = Math.max(0, 25 - (totalFaltas / totalAulas * 100)).toFixed(0);
        
        document.getElementById('totalFaltas').textContent = totalFaltas;
        document.getElementById('frequenciaGeral').textContent = frequenciaGeral + '%';
        document.getElementById('materiasCriticas').textContent = materiasCriticas;
        document.getElementById('limiteFaltas').textContent = limiteRestante + '%';
    }

    function preencherMateriasGrid() {
        const grid = document.getElementById('materiasGrid');
        grid.innerHTML = '';

        frequenciaData.materias.forEach(materia => {
            const frequencia = ((materia.aulasTotais - materia.faltas) / materia.aulasTotais * 100).toFixed(1);
            const percentualFaltas = (materia.faltas / materia.aulasTotais * 100).toFixed(1);
            
            const card = document.createElement('div');
            card.className = `materia-card ${materia.status}`;
            card.onclick = () => mostrarDetalhesMateria(materia.nome);
            
            card.innerHTML = `
                <div class="materia-header">
                    <div>
                        <div class="materia-name">${materia.nome}</div>
                        <div class="materia-professor">${materia.professor}</div>
                    </div>
                    <span class="materia-status status-${materia.status}">
                        ${materia.status === 'critical' ? 'Crítico' : materia.status === 'warning' ? 'Atenção' : 'Regular'}
                    </span>
                </div>
                
                <div class="materia-stats">
                    <div class="stat-item">
                        <div class="stat-value">${materia.faltas}</div>
                        <div class="stat-label">Faltas</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-value">${frequencia}%</div>
                        <div class="stat-label">Frequência</div>
                    </div>
                </div>
                
                <div class="progress-container">
                    <div class="progress-info">
                        <span>${percentualFaltas}% de faltas</span>
                        <span>Limite: 25%</span>
                    </div>
                    <div class="progress-bar">
                        <div class="progress-fill progress-${materia.status}" style="width: ${Math.min(percentualFaltas, 100)}%"></div>
                    </div>
                </div>
            `;
            
            grid.appendChild(card);
        });
    }

    function preencherTabelaFaltas() {
        const tbody = document.getElementById('faltasTableBody');
        tbody.innerHTML = '';

        frequenciaData.materias.forEach(materia => {
            const frequencia = ((materia.aulasTotais - materia.faltas) / materia.aulasTotais * 100).toFixed(1);
            const percentualFaltas = (materia.faltas / materia.aulasTotais * 100).toFixed(1);
            const faltasRestantes = Math.floor(materia.aulasTotais * 0.25) - materia.faltas;
            
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${materia.nome}</td>
                <td>${materia.professor}</td>
                <td class="${materia.status === 'critical' ? 'critical' : materia.status === 'warning' ? 'warning' : 'good'}">${materia.faltas}</td>
                <td>${materia.aulasTotais}</td>
                <td>${frequencia}%</td>
                <td><span class="materia-status status-${materia.status}">${materia.status === 'critical' ? 'Crítico' : materia.status === 'warning' ? 'Atenção' : 'Regular'}</span></td>
                <td>25%</td>
                <td class="${faltasRestantes < 0 ? 'critical' : faltasRestantes <= 5 ? 'warning' : 'good'}">
                    ${faltasRestantes >= 0 ? `${faltasRestantes} faltas` : 'Excedido'}
                </td>
            `;
            
            tbody.appendChild(row);
        });
    }

    function criarAlertas() {
        const grid = document.getElementById('alertasGrid');
        grid.innerHTML = '';
        
        const materiasCriticas = frequenciaData.materias.filter(m => m.status === 'critical');
        
        if (materiasCriticas.length > 0) {
            materiasCriticas.forEach(materia => {
                const alerta = document.createElement('div');
                alerta.className = 'alerta-card critical';
                alerta.innerHTML = `
                    <div class="alerta-icon">⚠️</div>
                    <div class="alerta-content">
                        <h3>${materia.nome} - Situação Crítica</h3>
                        <p>Você possui ${materia.faltas} faltas nesta disciplina. O limite é de ${Math.floor(materia.aulasTotais * 0.25)} faltas. Recomendamos atenção imediata.</p>
                    </div>
                `;
                grid.appendChild(alerta);
            });
        }
        
        // Alerta geral
        const totalFaltas = frequenciaData.materias.reduce((acc, m) => acc + m.faltas, 0);
        if (totalFaltas > 30) {
            const alerta = document.createElement('div');
            alerta.className = 'alerta-card warning';
            alerta.innerHTML = `
                <div class="alerta-icon">📊</div>
                <div class="alerta-content">
                    <h3>Frequência Geral Baixa</h3>
                    <p>Sua frequência geral está em ${document.getElementById('frequenciaGeral').textContent}. É importante melhorar a assiduidade para evitar problemas.</p>
                </div>
            `;
            grid.appendChild(alerta);
        }

        // Se não houver alertas críticos, mostrar mensagem positiva
        if (materiasCriticas.length === 0 && totalFaltas <= 30) {
            const alerta = document.createElement('div');
            alerta.className = 'alerta-card good';
            alerta.innerHTML = `
                <div class="alerta-icon">✅</div>
                <div class="alerta-content">
                    <h3>Situação Regular</h3>
                    <p>Sua frequência está dentro dos limites aceitáveis. Continue mantendo a assiduidade!</p>
                </div>
            `;
            grid.appendChild(alerta);
        }
    }

    function configurarEventos() {
        // Filtro de status
        document.getElementById('filterStatus').addEventListener('change', function() {
            const status = this.value;
            const cards = document.querySelectorAll('.materia-card');
            
            cards.forEach(card => {
                if (status === 'all' || card.classList.contains(status)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
        
        // Botão de exportar
        document.getElementById('exportBtn').addEventListener('click', function() {
            alert('Relatório exportado com sucesso!');
            // Aqui iria a lógica real de exportação
        });
        
        // Modal
        const modal = document.getElementById('detailsModal');
        const closeModal = document.querySelector('.close-modal');
        
        closeModal.addEventListener('click', function() {
            modal.style.display = 'none';
        });
        
        window.addEventListener('click', function(event) {
            if (event.target === modal) {
                modal.style.display = 'none';
            }
        });
    }

    // Função para mostrar detalhes da matéria
    window.mostrarDetalhesMateria = function(nomeMateria) {
        const materia = frequenciaData.materias.find(m => m.nome === nomeMateria);
        const modal = document.getElementById('detailsModal');
        const modalTitle = document.getElementById('modalTitle');
        const modalContent = document.getElementById('modalContent');
        
        if (materia) {
            const frequencia = ((materia.aulasTotais - materia.faltas) / materia.aulasTotais * 100).toFixed(1);
            const limiteFaltas = Math.floor(materia.aulasTotais * 0.25);
            const faltasRestantes = limiteFaltas - materia.faltas;
            
            modalTitle.textContent = `Detalhes - ${materia.nome}`;
            modalContent.innerHTML = `
                <div class="modal-details">
                    <div class="detail-grid">
                        <div class="detail-item">
                            <strong>Professor:</strong> ${materia.professor}
                        </div>
                        <div class="detail-item">
                            <strong>Total de Aulas:</strong> ${materia.aulasTotais}
                        </div>
                        <div class="detail-item">
                            <strong>Faltas Registradas:</strong> <span class="${materia.status}">${materia.faltas}</span>
                        </div>
                        <div class="detail-item">
                            <strong>Frequência:</strong> <span class="${frequencia >= 75 ? 'good' : frequencia >= 60 ? 'warning' : 'critical'}">${frequencia}%</span>
                        </div>
                        <div class="detail-item">
                            <strong>Limite de Faltas:</strong> ${limiteFaltas} (25%)
                        </div>
                        <div class="detail-item">
                            <strong>Faltas Restantes:</strong> <span class="${faltasRestantes > 5 ? 'good' : faltasRestantes > 0 ? 'warning' : 'critical'}">${faltasRestantes}</span>
                        </div>
                    </div>
                    
                    <div class="progress-detalhado">
                        <h3>Progresso de Faltas</h3>
                        <div class="progress-container">
                            <div class="progress-info">
                                <span>${materia.faltas} de ${limiteFaltas} faltas</span>
                                <span>${((materia.faltas / limiteFaltas) * 100).toFixed(1)}%</span>
                            </div>
                            <div class="progress-bar">
                                <div class="progress-fill progress-${materia.status}" style="width: ${Math.min((materia.faltas / limiteFaltas) * 100, 100)}%"></div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="recomendacoes">
                        <h3>Recomendações</h3>
                        <ul>
                            <li>📚 Comparecer às aulas regularmente</li>
                            <li>📝 Justificar faltas quando necessário</li>
                            <li>👥 Procurar orientação pedagógica</li>
                            ${faltasRestantes <= 2 ? '<li>⚠️ ATENÇÃO: Poucas faltas restantes!</li>' : ''}
                        </ul>
                    </div>
                </div>
            `;
            
            modal.style.display = 'block';
        }
    };
});