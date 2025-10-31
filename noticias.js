document.addEventListener('DOMContentLoaded', function() {
    // Dados das notícias e eventos
    const newsData = {
        featured: {
            id: 1,
            title: "Feira de Ciências 2024 - Inscrições Abertas!",
            category: "events",
            excerpt: "Participe da maior feira de ciências da escola com projetos inovadores. Premiação especial para os melhores trabalhos.",
            image: "🔬",
            date: "25/04/2024",
            author: "Coordenação de Ciências",
            content: `
                <h1>Feira de Ciências 2024</h1>
                <div class="news-meta">
                    <span>📅 25 de Abril de 2024</span>
                    <span>👤 Coordenação de Ciências</span>
                </div>
                
                <div class="news-content-full">
                    <p>Estão abertas as inscrições para a Feira de Ciências 2024, o maior evento científico da nossa escola!</p>
                    
                    <h2>📋 Como Participar</h2>
                    <ul>
                        <li>Inscrições até 15 de Maio</li>
                        <li>Projetos individuais ou em grupo (máx. 4 pessoas)</li>
                        <li>Temas livres ou sugeridos pelos professores</li>
                    </ul>
                    
                    <h2>🏆 Premiação</h2>
                    <ul>
                        <li>1º Lugar: Tablet + Medalha</li>
                        <li>2º Lugar: Fone Bluetooth + Medalha</li>
                        <li>3º Lugar: Kit Ciências + Medalha</li>
                        <li>Menção Honrosa: Certificado</li>
                    </ul>
                    
                    <h2>📅 Cronograma</h2>
                    <ul>
                        <li>Inscrições: 25/04 a 15/05</li>
                        <li>Desenvolvimento: 16/05 a 20/06</li>
                        <li>Apresentação: 25/06 (Auditório Principal)</li>
                    </ul>
                    
                    <p>Não perca essa oportunidade de mostrar seu talento científico!</p>
                </div>
            `
        },
        news: [
            {
                id: 2,
                title: "Passeio ao Museu de Ciências",
                category: "trips",
                excerpt: "Visita técnica ao Museu de Ciências com atividades interativas para todos os alunos.",
                image: "🏛️",
                date: "20/04/2024",
                author: "Coordenação Pedagógica"
            },
            {
                id: 3,
                title: "Campeonato de Matemática",
                category: "academic",
                excerpt: "Inscrições abertas para o campeonato interno de matemática. Premiação especial!",
                image: "🧮",
                date: "18/04/2024",
                author: "Departamento de Matemática"
            },
            {
                id: 4,
                title: "Festival de Esportes",
                category: "sports",
                excerpt: "Venha participar do festival de esportes com diversas modalidades e competições.",
                image: "⚽",
                date: "15/04/2024",
                author: "Educação Física"
            },
            {
                id: 5,
                title: "Oficina de Robótica",
                category: "academic",
                excerpt: "Aprenda programação e montagem de robôs na nossa oficina gratuita.",
                image: "🤖",
                date: "12/04/2024",
                author: "Laboratório de Tecnologia"
            },
            {
                id: 6,
                title: "Visita à Empresa de Tecnologia",
                category: "trips",
                excerpt: "Conheça o dia a dia de uma grande empresa de tecnologia da região.",
                image: "💻",
                date: "10/04/2024",
                author: "Coordenação de Carreiras"
            },
            {
                id: 7,
                title: "Sarau Cultural",
                category: "cultural",
                excerpt: "Noite de apresentações artísticas com música, poesia e dança.",
                image: "🎭",
                date: "08/04/2024",
                author: "Departamento de Artes"
            },
            {
                id: 8,
                title: "Palestra: Profissões do Futuro",
                category: "academic",
                excerpt: "Especialistas discutem as carreiras mais promissoras para os próximos anos.",
                image: "🚀",
                date: "05/04/2024",
                author: "Orientação Vocacional"
            }
        ],
        events: [
            {
                id: 1,
                title: "Feira de Ciências",
                date: "25/06/2024",
                time: "08:00 - 17:00",
                location: "Auditório Principal"
            },
            {
                id: 2,
                title: "Passeio ao Museu",
                date: "20/05/2024",
                time: "07:30 - 13:00",
                location: "Museu de Ciências"
            },
            {
                id: 3,
                title: "Campeonato de Matemática",
                date: "15/05/2024",
                time: "10:00 - 12:00",
                location: "Sala 201"
            },
            {
                id: 4,
                title: "Festival de Esportes",
                date: "30/04/2024",
                time: "08:00 - 16:00",
                location: "Quadra Poliesportiva"
            },
            {
                id: 5,
                title: "Reunião de Pais",
                date: "22/04/2024",
                time: "19:00 - 21:00",
                location: "Salas de Aula"
            }
        ]
    };

    // Inicializar a página
    initNews();

    function initNews() {
        // Preencher estatísticas
        document.getElementById('activeNews').textContent = newsData.news.length + 1; // + featured
        document.getElementById('nextEvent').textContent = newsData.events[0].title;
        
        // Preencher notícia em destaque
        renderFeaturedNews();
        
        // Preencher grid de notícias
        renderNewsGrid();
        
        // Preencher timeline de eventos
        renderEventsTimeline();
        
        // Configurar data de atualização
        document.getElementById('lastUpdate').textContent = new Date().toLocaleDateString('pt-BR');
        
        // Configurar eventos
        configurarEventos();
    }

    function renderFeaturedNews() {
        const featured = newsData.featured;
        const container = document.getElementById('featuredNews');
        
        container.innerHTML = `
            <div class="featured-content">
                <div class="featured-image">
                    ${featured.image}
                </div>
                <div class="featured-info">
                    <span class="featured-badge">Destaque</span>
                    <h2 class="featured-title">${featured.title}</h2>
                    <p class="featured-excerpt">${featured.excerpt}</p>
                    <div class="featured-meta">
                        <span>📅 ${featured.date}</span>
                        <span>👤 ${featured.author}</span>
                    </div>
                    <button class="read-more-btn" onclick="openNewsModal(${featured.id})">
                        Ler Mais
                    </button>
                </div>
            </div>
        `;
    }

    function renderNewsGrid() {
        const grid = document.getElementById('newsGrid');
        grid.innerHTML = '';

        newsData.news.forEach(news => {
            const categoryNames = {
                'events': 'Eventos',
                'trips': 'Passeios',
                'academic': 'Acadêmico',
                'sports': 'Esportes',
                'cultural': 'Cultural'
            };

            const card = document.createElement('div');
            card.className = 'news-card';
            card.onclick = () => openNewsModal(news.id);
            
            card.innerHTML = `
                <div class="news-image">
                    ${news.image}
                </div>
                <div class="news-content">
                    <span class="news-category">${categoryNames[news.category]}</span>
                    <h3 class="news-title">${news.title}</h3>
                    <p class="news-excerpt">${news.excerpt}</p>
                    <div class="news-meta">
                        <span class="news-date">📅 ${news.date}</span>
                        <span>👤 ${news.author}</span>
                    </div>
                </div>
            `;
            
            grid.appendChild(card);
        });
    }

    function renderEventsTimeline() {
        const timeline = document.getElementById('eventsTimeline');
        timeline.innerHTML = '';

        newsData.events.forEach(event => {
            const [day, month, year] = event.date.split('/');
            const monthNames = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
            
            const eventItem = document.createElement('div');
            eventItem.className = 'event-item';
            
            eventItem.innerHTML = `
                <div class="event-date">
                    <div class="event-day">${day}</div>
                    <div class="event-month">${monthNames[parseInt(month) - 1]}</div>
                </div>
                <div class="event-info">
                    <h3>${event.title}</h3>
                    <p>Local: ${event.location}</p>
                </div>
                <div class="event-time">
                    <span>🕒 ${event.time}</span>
                </div>
            `;
            
            timeline.appendChild(eventItem);
        });
    }

    function configurarEventos() {
        // Filtro de categoria
        document.getElementById('categoryFilter').addEventListener('change', function() {
            const category = this.value;
            filterNewsByCategory(category);
        });
        
        // Busca de notícias
        document.getElementById('searchNews').addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            searchNews(searchTerm);
        });
        
        // Botão de atualizar
        document.getElementById('refreshBtn').addEventListener('click', function() {
            // Simular atualização
            this.innerHTML = '<span class="btn-icon">⏳</span> Atualizando...';
            setTimeout(() => {
                this.innerHTML = '<span class="btn-icon">🔄</span> Atualizar';
                alert('Notícias atualizadas com sucesso!');
            }, 1000);
        });
        
        // Modal
        const modals = document.querySelectorAll('.modal');
        const closeButtons = document.querySelectorAll('.close-modal');
        
        closeButtons.forEach(button => {
            button.addEventListener('click', function() {
                modals.forEach(modal => {
                    modal.style.display = 'none';
                });
            });
        });
        
        window.addEventListener('click', function(event) {
            modals.forEach(modal => {
                if (event.target === modal) {
                    modal.style.display = 'none';
                }
            });
        });

        // Botão de inscrição
        document.querySelector('.subscribe-btn').addEventListener('click', function() {
            alert('Inscrição realizada com sucesso! Você receberá as notícias por email.');
            document.getElementById('subscribeModal').style.display = 'none';
        });
    }

    function filterNewsByCategory(category) {
        const allNews = [newsData.featured, ...newsData.news];
        const grid = document.getElementById('newsGrid');
        
        if (category === 'all') {
            renderNewsGrid();
            document.getElementById('featuredNews').style.display = 'block';
        } else {
            const filteredNews = allNews.filter(news => news.category === category);
            
            grid.innerHTML = '';
            filteredNews.forEach(news => {
                if (news.id === 1) { // Featured
                    document.getElementById('featuredNews').style.display = 'block';
                } else {
                    const categoryNames = {
                        'events': 'Eventos',
                        'trips': 'Passeios',
                        'academic': 'Acadêmico',
                        'sports': 'Esportes',
                        'cultural': 'Cultural'
                    };

                    const card = document.createElement('div');
                    card.className = 'news-card';
                    card.onclick = () => openNewsModal(news.id);
                    
                    card.innerHTML = `
                        <div class="news-image">
                            ${news.image}
                        </div>
                        <div class="news-content">
                            <span class="news-category">${categoryNames[news.category]}</span>
                            <h3 class="news-title">${news.title}</h3>
                            <p class="news-excerpt">${news.excerpt}</p>
                            <div class="news-meta">
                                <span class="news-date">📅 ${news.date}</span>
                                <span>👤 ${news.author}</span>
                            </div>
                        </div>
                    `;
                    
                    grid.appendChild(card);
                }
            });
            
            if (category !== 'all' && !filteredNews.some(news => news.id === 1)) {
                document.getElementById('featuredNews').style.display = 'none';
            }
        }
    }

    function searchNews(searchTerm) {
        const allNews = [newsData.featured, ...newsData.news];
        const grid = document.getElementById('newsGrid');
        
        if (searchTerm === '') {
            renderNewsGrid();
            document.getElementById('featuredNews').style.display = 'block';
            return;
        }
        
        const filteredNews = allNews.filter(news => 
            news.title.toLowerCase().includes(searchTerm) ||
            news.excerpt.toLowerCase().includes(searchTerm) ||
            news.author.toLowerCase().includes(searchTerm)
        );
        
        grid.innerHTML = '';
        filteredNews.forEach(news => {
            if (news.id === 1) { // Featured
                document.getElementById('featuredNews').style.display = 'block';
            } else {
                const categoryNames = {
                    'events': 'Eventos',
                    'trips': 'Passeios',
                    'academic': 'Acadêmico',
                    'sports': 'Esportes',
                    'cultural': 'Cultural'
                };

                const card = document.createElement('div');
                card.className = 'news-card';
                card.onclick = () => openNewsModal(news.id);
                
                card.innerHTML = `
                    <div class="news-image">
                        ${news.image}
                    </div>
                    <div class="news-content">
                        <span class="news-category">${categoryNames[news.category]}</span>
                        <h3 class="news-title">${news.title}</h3>
                        <p class="news-excerpt">${news.excerpt}</p>
                        <div class="news-meta">
                            <span class="news-date">📅 ${news.date}</span>
                            <span>👤 ${news.author}</span>
                        </div>
                    </div>
                `;
                
                grid.appendChild(card);
            }
        });
        
        if (searchTerm !== '' && !filteredNews.some(news => news.id === 1)) {
            document.getElementById('featuredNews').style.display = 'none';
        }
    }

    // Funções globais
    window.openNewsModal = function(newsId) {
        const allNews = [newsData.featured, ...newsData.news];
        const news = allNews.find(n => n.id === newsId);
        const modal = document.getElementById('newsModal');
        const modalContent = document.getElementById('modalContent');
        
        if (news) {
            modalContent.innerHTML = news.content || `
                <h1>${news.title}</h1>
                <div class="news-meta">
                    <span>📅 ${news.date}</span>
                    <span>👤 ${news.author}</span>
                </div>
                <div class="news-content-full">
                    <p>${news.excerpt}</p>
                    <p>Mais detalhes em breve...</p>
                </div>
            `;
            
            modal.style.display = 'block';
        }
    };

    window.showCategory = function(category) {
        document.getElementById('categoryFilter').value = category;
        filterNewsByCategory(category);
        
        // Scroll para a seção de notícias
        document.querySelector('.news-section').scrollIntoView({
            behavior: 'smooth'
        });
    };

    window.showModal = function(type) {
        if (type === 'subscribe') {
            document.getElementById('subscribeModal').style.display = 'block';
        }
    };
});