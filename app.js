// Podnikatelský Asistent - Main Application JavaScript

class BusinessAssistant {
    constructor() {
        // Data storage in memory
        this.data = {
            businessIdeas: {
                dropshipping: [
                    "Ekologické kuchyňské nádobí",
                    "Smart domácí gadgety",
                    "Fitness doplňky pro domácí cvičení",
                    "Udržitelné módní doplňky",
                    "Minimalistický kancelářský nábytek",
                    "Přírodní kosmetika a wellness produkty",
                    "Pet-friendly produkty pro domácí mazlíčky",
                    "Tech doplňky pro vzdálenou práci"
                ],
                kreativni_sluzby: [
                    "Logo design pro startups",
                    "Social media content creation",
                    "Webdesign pro malé firmy",
                    "Branding balíčky pro podnikatele",
                    "Produktová fotografie",
                    "Video editing pro YouTube kanály",
                    "Tvorba prezentací a pitch decks",
                    "UX/UI consulting"
                ],
                udrzitelne_produkty: [
                    "Znovu použitelné obaly na jídlo",
                    "Solární nabíječky a power banky",
                    "Bambusové produkty pro domácnost",
                    "Kompostovatelné obaly",
                    "Recyklované módní kousky",
                    "Přírodní čisticí prostředky",
                    "Vertikální zahrádky do bytu",
                    "Úsporné vodní filtry"
                ]
            },
            motivationalQuotes: [
                "Úspěch je součet malých denních úsilí opakovaných den za dnem.",
                "Nejlepší čas na zasazení stromu byl před 20 lety. Druhý nejlepší čas je teď.",
                "Neočekávej příležitosti, vytvoř ji.",
                "Rozdíl mezi obyčejným a mimořádným je to malé 'extra'.",
                "Nepotřebuješ být skvělý, abys začal, ale musíš začít, abys byl skvělý.",
                "Podnikání je způsob života, ne jen práce.",
                "Každý expert byl kdysi začátečník.",
                "Investice do znalostí přináší nejlepší úroky."
            ],
            tasks: [],
            currentQuoteIndex: 0,
            isDarkMode: false
        };

        this.taskIdCounter = 1;
        this.init();
    }

    init() {
        this.bindEvents();
        this.initTheme();
        this.showRandomQuote();
        this.updateTaskCounters();
    }

    bindEvents() {
        // Navigation
        document.querySelectorAll('.nav-tab').forEach(tab => {
            tab.addEventListener('click', (e) => {
                this.navigateToSection(e.target.dataset.section);
            });
        });

        // Dashboard navigation buttons
        document.querySelectorAll('[data-navigate]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.navigateToSection(e.target.dataset.navigate);
            });
        });

        // Theme toggle
        document.getElementById('themeToggle').addEventListener('click', () => {
            this.toggleTheme();
        });

        // Ideas generator
        document.getElementById('generateIdea').addEventListener('click', () => {
            this.generateBusinessIdea();
        });

        document.getElementById('copyIdea').addEventListener('click', () => {
            this.copyIdeaToClipboard();
        });

        // Profit calculator
        document.getElementById('profitForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.calculateProfit();
        });

        // Tasks
        document.getElementById('taskForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.addTask();
        });

        document.getElementById('clearCompleted').addEventListener('click', () => {
            this.clearCompletedTasks();
        });

        document.getElementById('exportTasks').addEventListener('click', () => {
            this.showExportModal();
        });

        // Inspiration
        document.getElementById('newQuote').addEventListener('click', () => {
            this.showRandomQuote();
        });

        document.getElementById('copyQuote').addEventListener('click', () => {
            this.copyQuoteToClipboard();
        });

        // Modal events
        document.querySelectorAll('.modal-close').forEach(btn => {
            btn.addEventListener('click', () => {
                this.closeModal();
            });
        });

        document.getElementById('copyExportData').addEventListener('click', () => {
            this.copyExportData();
        });

        // Modal backdrop click
        document.getElementById('exportModal').addEventListener('click', (e) => {
            if (e.target === e.currentTarget) {
                this.closeModal();
            }
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.altKey) {
                switch(e.key) {
                    case 'g':
                    case 'G':
                        e.preventDefault();
                        this.navigateToSection('ideas');
                        break;
                    case 'c':
                    case 'C':
                        e.preventDefault();
                        this.navigateToSection('calculator');
                        break;
                    case 't':
                    case 'T':
                        e.preventDefault();
                        this.navigateToSection('tasks');
                        break;
                    case 'i':
                    case 'I':
                        e.preventDefault();
                        this.navigateToSection('inspiration');
                        break;
                }
            }
        });

        // Auto-calculate profit on input change
        ['costPrice', 'sellPrice', 'quantity'].forEach(id => {
            document.getElementById(id).addEventListener('input', () => {
                this.calculateProfit();
            });
        });
    }

    navigateToSection(sectionId) {
        // Hide all sections
        document.querySelectorAll('.section').forEach(section => {
            section.classList.remove('active');
        });

        // Show target section
        document.getElementById(sectionId).classList.add('active');

        // Update navigation tabs
        document.querySelectorAll('.nav-tab').forEach(tab => {
            tab.classList.remove('active');
        });
        document.querySelector(`[data-section="${sectionId}"]`).classList.add('active');
    }

    initTheme() {
        const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        this.data.isDarkMode = isDark;
        this.updateThemeIcon();
    }

    toggleTheme() {
        this.data.isDarkMode = !this.data.isDarkMode;
        document.documentElement.setAttribute('data-color-scheme', this.data.isDarkMode ? 'dark' : 'light');
        this.updateThemeIcon();
    }

    updateThemeIcon() {
        const icon = document.getElementById('themeIcon');
        icon.textContent = this.data.isDarkMode ? '☀️' : '🌙';
    }

    generateBusinessIdea() {
        const category = document.getElementById('ideaCategory').value;
        const ideas = this.data.businessIdeas[category];
        const randomIdea = ideas[Math.floor(Math.random() * ideas.length)];
        
        document.getElementById('ideaText').textContent = randomIdea;
        document.getElementById('generatedIdea').classList.remove('hidden');
        
        this.showToast('Nový nápad byl vygenerován!', 'success');
    }

    copyIdeaToClipboard() {
        const ideaText = document.getElementById('ideaText').textContent;
        this.copyToClipboard(ideaText, 'Nápad byl zkopírován do schránky!');
    }

    calculateProfit() {
        const costPrice = parseFloat(document.getElementById('costPrice').value) || 0;
        const sellPrice = parseFloat(document.getElementById('sellPrice').value) || 0;
        const quantity = parseInt(document.getElementById('quantity').value) || 1;

        if (costPrice <= 0 || sellPrice <= 0) {
            this.clearResults();
            return;
        }

        const profitPerUnit = sellPrice - costPrice;
        const totalProfit = profitPerUnit * quantity;
        const margin = ((profitPerUnit / sellPrice) * 100);
        const roi = ((profitPerUnit / costPrice) * 100);

        this.updateResults({
            profitPerUnit,
            totalProfit,
            margin,
            roi
        });
    }

    updateResults(results) {
        const formatCurrency = (value) => `${value.toFixed(2)} Kč`;
        const formatPercentage = (value) => `${value.toFixed(1)}%`;

        document.getElementById('profitPerUnit').textContent = formatCurrency(results.profitPerUnit);
        document.getElementById('totalProfit').textContent = formatCurrency(results.totalProfit);
        document.getElementById('margin').textContent = formatPercentage(results.margin);
        document.getElementById('roi').textContent = formatPercentage(results.roi);

        // Add positive/negative classes
        this.updateResultClasses('profitPerUnit', results.profitPerUnit);
        this.updateResultClasses('totalProfit', results.totalProfit);
        this.updateResultClasses('margin', results.margin);
        this.updateResultClasses('roi', results.roi);
    }

    updateResultClasses(elementId, value) {
        const element = document.getElementById(elementId).parentElement;
        element.classList.remove('positive', 'negative');
        if (value > 0) {
            element.classList.add('positive');
        } else if (value < 0) {
            element.classList.add('negative');
        }
    }

    clearResults() {
        ['profitPerUnit', 'totalProfit', 'margin', 'roi'].forEach(id => {
            document.getElementById(id).textContent = '-';
            document.getElementById(id).parentElement.classList.remove('positive', 'negative');
        });
    }

    addTask() {
        const taskInput = document.getElementById('taskInput');
        const prioritySelect = document.getElementById('taskPriority');
        
        const taskText = taskInput.value.trim();
        if (!taskText) {
            this.showToast('Zadejte text úkolu!', 'error');
            return;
        }

        const task = {
            id: this.taskIdCounter++,
            text: taskText,
            priority: prioritySelect.value,
            completed: false,
            createdAt: new Date()
        };

        this.data.tasks.push(task);
        this.renderTasks();
        
        taskInput.value = '';
        prioritySelect.value = 'medium';
        
        this.showToast('Úkol byl přidán!', 'success');
    }

    renderTasks() {
        const activeTasks = this.data.tasks.filter(task => !task.completed);
        const completedTasks = this.data.tasks.filter(task => task.completed);

        this.renderTaskList(activeTasks, 'activeTasks');
        this.renderTaskList(completedTasks, 'completedTasks');
        this.updateTaskCounters();
    }

    renderTaskList(tasks, containerId) {
        const container = document.getElementById(containerId);
        
        if (tasks.length === 0) {
            container.innerHTML = '<p style="color: var(--color-text-secondary); text-align: center; margin: var(--space-24) 0;">Žádné úkoly</p>';
            return;
        }

        container.innerHTML = tasks.map(task => this.createTaskHTML(task)).join('');
        
        // Add event listeners to task elements
        container.querySelectorAll('.task-item').forEach(taskElement => {
            this.bindTaskEvents(taskElement);
        });
    }

    createTaskHTML(task) {
        const priorityLabels = {
            high: 'Vysoká',
            medium: 'Střední',
            low: 'Nízká'
        };

        return `
            <div class="task-item ${task.completed ? 'completed' : ''}" 
                 data-task-id="${task.id}" 
                 draggable="true">
                <div class="task-content">
                    <span class="task-text">${this.escapeHtml(task.text)}</span>
                    <span class="task-priority ${task.priority}">${priorityLabels[task.priority]}</span>
                    <div class="task-actions">
                        <button class="task-btn complete" title="${task.completed ? 'Označit jako aktivní' : 'Označit jako dokončený'}">
                            ${task.completed ? '↶' : '✓'}
                        </button>
                        <button class="task-btn delete" title="Smazat úkol">✕</button>
                    </div>
                </div>
            </div>
        `;
    }

    bindTaskEvents(taskElement) {
        const taskId = parseInt(taskElement.dataset.taskId);
        
        // Complete/uncomplete task
        taskElement.querySelector('.complete').addEventListener('click', () => {
            this.toggleTaskCompletion(taskId);
        });

        // Delete task
        taskElement.querySelector('.delete').addEventListener('click', () => {
            this.deleteTask(taskId);
        });

        // Drag and drop
        taskElement.addEventListener('dragstart', (e) => {
            e.dataTransfer.setData('text/plain', taskId.toString());
            taskElement.classList.add('dragging');
        });

        taskElement.addEventListener('dragend', () => {
            taskElement.classList.remove('dragging');
        });

        // Drop zones
        document.querySelectorAll('.tasks-list').forEach(dropZone => {
            dropZone.addEventListener('dragover', (e) => {
                e.preventDefault();
                dropZone.classList.add('drag-over');
            });

            dropZone.addEventListener('dragleave', () => {
                dropZone.classList.remove('drag-over');
            });

            dropZone.addEventListener('drop', (e) => {
                e.preventDefault();
                dropZone.classList.remove('drag-over');
                
                const draggedTaskId = parseInt(e.dataTransfer.getData('text/plain'));
                const isCompletedZone = dropZone.id === 'completedTasks';
                
                this.moveTask(draggedTaskId, isCompletedZone);
            });
        });
    }

    toggleTaskCompletion(taskId) {
        const task = this.data.tasks.find(t => t.id === taskId);
        if (task) {
            task.completed = !task.completed;
            this.renderTasks();
            this.showToast(task.completed ? 'Úkol dokončen!' : 'Úkol označen jako aktivní!', 'success');
        }
    }

    moveTask(taskId, toCompleted) {
        const task = this.data.tasks.find(t => t.id === taskId);
        if (task && task.completed !== toCompleted) {
            task.completed = toCompleted;
            this.renderTasks();
            this.showToast(toCompleted ? 'Úkol přesunut do dokončených!' : 'Úkol přesunut do aktivních!', 'success');
        }
    }

    deleteTask(taskId) {
        this.data.tasks = this.data.tasks.filter(t => t.id !== taskId);
        this.renderTasks();
        this.showToast('Úkol byl smazán!', 'success');
    }

    clearCompletedTasks() {
        const completedCount = this.data.tasks.filter(t => t.completed).length;
        if (completedCount === 0) {
            this.showToast('Žádné dokončené úkoly k vymazání!', 'error');
            return;
        }

        this.data.tasks = this.data.tasks.filter(t => !t.completed);
        this.renderTasks();
        this.showToast(`Vymazáno ${completedCount} dokončených úkolů!`, 'success');
    }

    updateTaskCounters() {
        const activeCount = this.data.tasks.filter(t => !t.completed).length;
        const completedCount = this.data.tasks.filter(t => t.completed).length;
        
        document.getElementById('activeCount').textContent = activeCount;
        document.getElementById('completedCount').textContent = completedCount;
    }

    showExportModal() {
        if (this.data.tasks.length === 0) {
            this.showToast('Žádné úkoly k exportu!', 'error');
            return;
        }

        const exportData = this.generateExportData();
        document.getElementById('exportData').value = exportData;
        document.getElementById('exportModal').classList.remove('hidden');
    }

    generateExportData() {
        const now = new Date().toLocaleString('cs-CZ');
        let exportText = `Export úkolů - ${now}\n\n`;

        const activeTasks = this.data.tasks.filter(t => !t.completed);
        const completedTasks = this.data.tasks.filter(t => t.completed);

        if (activeTasks.length > 0) {
            exportText += `AKTIVNÍ ÚKOLY (${activeTasks.length}):\n`;
            exportText += activeTasks.map(task => `- ${task.text} [${task.priority}]`).join('\n');
            exportText += '\n\n';
        }

        if (completedTasks.length > 0) {
            exportText += `DOKONČENÉ ÚKOLY (${completedTasks.length}):\n`;
            exportText += completedTasks.map(task => `✓ ${task.text} [${task.priority}]`).join('\n');
        }

        return exportText;
    }

    copyExportData() {
        const exportData = document.getElementById('exportData').value;
        this.copyToClipboard(exportData, 'Export byl zkopírován do schránky!');
        this.closeModal();
    }

    closeModal() {
        document.querySelectorAll('.modal').forEach(modal => {
            modal.classList.add('hidden');
        });
    }

    showRandomQuote() {
        const quotes = this.data.motivationalQuotes;
        let newIndex;
        
        // Ensure we don't show the same quote twice in a row
        do {
            newIndex = Math.floor(Math.random() * quotes.length);
        } while (newIndex === this.data.currentQuoteIndex && quotes.length > 1);
        
        this.data.currentQuoteIndex = newIndex;
        document.getElementById('currentQuote').textContent = quotes[newIndex];
        
        this.showToast('Nový motivační citát!', 'success');
    }

    copyQuoteToClipboard() {
        const quote = document.getElementById('currentQuote').textContent;
        this.copyToClipboard(quote, 'Citát byl zkopírován do schránky!');
    }

    copyToClipboard(text, successMessage) {
        if (navigator.clipboard) {
            navigator.clipboard.writeText(text).then(() => {
                this.showToast(successMessage, 'success');
            }).catch(() => {
                this.fallbackCopyToClipboard(text, successMessage);
            });
        } else {
            this.fallbackCopyToClipboard(text, successMessage);
        }
    }

    fallbackCopyToClipboard(text, successMessage) {
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        textArea.style.top = '-999999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        
        try {
            document.execCommand('copy');
            this.showToast(successMessage, 'success');
        } catch (err) {
            this.showToast('Nepodařilo se zkopírovat do schránky', 'error');
        }
        
        document.body.removeChild(textArea);
    }

    showToast(message, type = 'success') {
        // Remove existing toasts
        document.querySelectorAll('.toast').forEach(toast => toast.remove());

        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.textContent = message;
        
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.remove();
        }, 3000);
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new BusinessAssistant();
});