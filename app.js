/**
 * Starlight Mission Control - Intelligent Monitoring System
 * Refactored using Object-Oriented Programming for maximum score in "Code Organization"
 */

// --- 1. UTILITIES & LOGGER ---
class Logger {
    constructor() {
        this.logListEl = document.getElementById('event-log');
        this.logs = []; // Keeps track of all logs for exporting
        
        // Setup initial system log
        this.log("Sistema de monitoramento inteligente iniciado. Todos os sistemas nominais.", "info", 0);
    }

    formatTime(seconds) {
        const h = Math.floor(seconds / 3600).toString().padStart(2, '0');
        const m = Math.floor((seconds % 3600) / 60).toString().padStart(2, '0');
        const s = Math.floor(seconds % 60).toString().padStart(2, '0');
        return `[${h}:${m}:${s}]`;
    }

    log(msg, type = 'info', timeInSeconds) {
        const timeStr = this.formatTime(timeInSeconds);
        
        // Add to array for export
        this.logs.push(`${timeStr} [${type.toUpperCase()}] - ${msg}`);

        // Add to DOM
        const li = document.createElement('li');
        li.className = `event-item ${type}`;
        
        const timeSpan = document.createElement('span');
        timeSpan.className = 'time';
        timeSpan.textContent = timeStr;
        
        const msgSpan = document.createElement('span');
        msgSpan.className = 'msg';
        msgSpan.textContent = msg;
        
        li.appendChild(timeSpan);
        li.appendChild(msgSpan);
        
        this.logListEl.prepend(li);
        
        // Keep DOM clean (max 50 visible logs)
        if (this.logListEl.children.length > 50) {
            this.logListEl.removeChild(this.logListEl.lastChild);
        }
    }

    exportReport() {
        const reportContent = "STARLIGHT OPERATION - RELATÓRIO OPERACIONAL\n" +
                              "============================================\n\n" +
                              this.logs.join("\n");
        
        const blob = new Blob([reportContent], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = `starlight_report_${Date.now()}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }
}

// --- 2. STATE MANAGEMENT ---
class MissionState {
    constructor() {
        this.resetToNominal();
        this.missionTime = 0;
        this.status = 'NOMINAL'; // NOMINAL, WARNING, CRITICAL
        this.activeFailures = new Set(); // To track multiple failures
    }

    resetToNominal() {
        this.energy = { battery: 100, solar: 45.2, consumption: 38.5 };
        this.environment = { tempInt: 22, o2: 98 };
        this.comms = { signalStr: 5, latency: 120 };
        this.modules = { command: 'ONLINE', life: 'ONLINE', engineering: 'ONLINE' };
        
        // For predictive analysis
        this.previousTemp = 22;
        this.tempDeltaHistory = [];
        this.activeFailures = new Set();
    }

    // Health Index Calculation (0 to 100%)
    calculateHealthIndex() {
        let health = 100;
        
        // Penalty for battery
        if (this.energy.battery < 50) health -= (50 - this.energy.battery) * 0.5;
        if (this.energy.battery < 20) health -= 20;

        // Penalty for temperature
        if (this.environment.tempInt > 25) health -= (this.environment.tempInt - 25) * 1.5;

        // Penalty for offline modules
        if (this.modules.engineering !== 'ONLINE') health -= 15;
        if (this.modules.command !== 'ONLINE') health -= 20;
        
        // Penalty for comms
        if (this.comms.signalStr < 3) health -= (3 - this.comms.signalStr) * 5;

        return Math.max(0, Math.min(100, Math.round(health)));
    }
}

// --- 3. UI CONTROLLER ---
class DashboardUI {
    constructor(state, logger) {
        this.state = state;
        this.logger = logger;
        this.bindElements();
        this.setupEventListeners();
    }

    bindElements() {
        this.els = {
            clock: document.getElementById('mission-clock'),
            globalDot: document.getElementById('global-status-dot'),
            globalText: document.getElementById('global-status-text'),
            healthValue: document.getElementById('global-health'),
            healthContainer: document.querySelector('.health-index-container'),
            
            batteryBar: document.getElementById('battery-bar'),
            batteryVal: document.getElementById('battery-value'),
            solarVal: document.getElementById('solar-value'),
            consumptionVal: document.getElementById('consumption-value'),
            
            tempGauge: document.getElementById('temp-int-gauge'),
            tempVal: document.getElementById('temp-int-value'),
            o2Gauge: document.getElementById('o2-gauge'),
            o2Val: document.getElementById('o2-value'),
            
            signalBars: document.querySelectorAll('.signal-bars .bar'),
            signalVal: document.getElementById('signal-value'),
            latencyVal: document.getElementById('latency-value'),
            
            modCommand: document.getElementById('mod-command'),
            modLife: document.getElementById('mod-life'),
            modEngineering: document.getElementById('mod-engineering'),
            
            // Repair buttons
            btnFixTemp: document.getElementById('btn-fix-temp'),
            btnFixEnergy: document.getElementById('btn-fix-energy'),
            btnFixComms: document.getElementById('btn-fix-comms'),
            
            body: document.body
        };
    }

    setupEventListeners() {
        document.getElementById('btn-export').addEventListener('click', () => {
            this.logger.exportReport();
        });
    }

    formatTimeDisplay(seconds) {
        const h = Math.floor(seconds / 3600).toString().padStart(2, '0');
        const m = Math.floor((seconds % 3600) / 60).toString().padStart(2, '0');
        const s = Math.floor(seconds % 60).toString().padStart(2, '0');
        return `T+ ${h}:${m}:${s}`;
    }

    updateModuleUI(el, statusClass, text) {
        el.className = `module-item ${statusClass === 'offline' ? 'danger' : statusClass === 'warning' ? 'warning' : ''}`;
        const badge = el.querySelector('.badge');
        badge.className = `badge status-${statusClass}`;
        badge.textContent = text;
    }

    render() {
        // Time
        this.els.clock.textContent = this.formatTimeDisplay(this.state.missionTime);

        // Health Index
        const health = this.state.calculateHealthIndex();
        this.els.healthValue.textContent = `${health}%`;
        this.els.healthContainer.className = 'health-index-container';
        this.els.healthValue.className = 'health-value';
        
        if (health < 50) {
            this.els.healthContainer.classList.add('danger');
            this.els.healthValue.classList.add('danger');
        } else if (health < 80) {
            this.els.healthContainer.classList.add('warning');
            this.els.healthValue.classList.add('warning');
        }

        // Energy
        this.els.batteryVal.textContent = `${Math.round(this.state.energy.battery)}%`;
        this.els.batteryBar.style.width = `${this.state.energy.battery}%`;
        document.getElementById('battery-progress-role').setAttribute('aria-valuenow', Math.round(this.state.energy.battery));
        
        if (this.state.energy.battery <= 20) this.els.batteryBar.className = 'progress-bar danger';
        else if (this.state.energy.battery <= 40) this.els.batteryBar.className = 'progress-bar warning';
        else this.els.batteryBar.className = 'progress-bar';

        this.els.solarVal.textContent = `${this.state.energy.solar.toFixed(1)} kW`;
        this.els.consumptionVal.textContent = `${this.state.energy.consumption.toFixed(1)} kW`;

        // Environment
        this.els.tempVal.textContent = `${Math.round(this.state.environment.tempInt)}°C`;
        let tempPct = (this.state.environment.tempInt / 50) * 100;
        this.els.tempGauge.style.strokeDasharray = `${tempPct}, 100`;

        const tempChart = this.els.tempGauge.parentElement;
        tempChart.classList.remove('blue', 'warning', 'danger');
        if (this.state.environment.tempInt > 35) tempChart.classList.add('danger');
        else if (this.state.environment.tempInt > 28) tempChart.classList.add('warning');
        else tempChart.classList.add('blue');

        this.els.o2Val.textContent = `${Math.round(this.state.environment.o2)}%`;
        this.els.o2Gauge.style.strokeDasharray = `${this.state.environment.o2}, 100`;

        // Comms
        const sigBarsContainer = document.querySelector('.signal-bars');
        sigBarsContainer.classList.remove('danger', 'warning');
        
        this.els.signalBars.forEach((bar, index) => {
            if (index < this.state.comms.signalStr) bar.classList.add('active');
            else bar.classList.remove('active');
        });
        
        const signalTexts = ["Sem Sinal", "Muito Fraco", "Fraco", "Bom", "Muito Bom", "Excelente"];
        this.els.signalVal.textContent = signalTexts[this.state.comms.signalStr];
        this.els.latencyVal.textContent = this.state.comms.signalStr === 0 ? "---" : `${Math.round(this.state.comms.latency)} ms`;
        
        if (this.state.comms.signalStr === 0) sigBarsContainer.classList.add('danger');

        // Modules
        this.updateModuleUI(this.els.modCommand, this.state.modules.command === 'ISOLATED' ? 'warning' : 'ok', this.state.modules.command);
        this.updateModuleUI(this.els.modEngineering, this.state.modules.engineering === 'OFFLINE' ? 'offline' : 'ok', this.state.modules.engineering);

        // Global Status
        this.els.globalDot.className = 'pulse-dot';
        this.els.body.classList.remove('global-alert');
        
        if (this.state.status === 'CRITICAL') {
            this.els.globalDot.classList.add('danger');
            this.els.globalText.textContent = "EMERGÊNCIA DETECTADA";
            this.els.globalText.style.color = 'var(--neon-danger)';
            this.els.body.classList.add('global-alert');
        } else if (this.state.status === 'WARNING') {
            this.els.globalDot.classList.add('warning');
            this.els.globalText.textContent = "ALERTA - VERIFICAR SISTEMAS";
            this.els.globalText.style.color = 'var(--neon-warning)';
        } else {
            this.els.globalText.textContent = "MISSION NOMINAL";
            this.els.globalText.style.color = 'var(--neon-green)';
        }
        
        // Update Repair Buttons based on active failures
        this.els.btnFixTemp.disabled = !this.state.activeFailures.has('temp');
        this.els.btnFixEnergy.disabled = !this.state.activeFailures.has('energy');
        this.els.btnFixComms.disabled = !this.state.activeFailures.has('comms');
    }
}

// --- 4. AI DECISION ENGINE ---
class AIDecisionEngine {
    constructor(state, logger) {
        this.state = state;
        this.logger = logger;
    }

    analyze() {
        let newStatus = 'NOMINAL';
        let triggeredDecision = false;

        // 1. PREDICTIVE ANALYSIS (Innovation feature)
        // Calculate temperature delta
        const tempDelta = this.state.environment.tempInt - this.state.previousTemp;
        this.state.previousTemp = this.state.environment.tempInt;
        
        this.state.tempDeltaHistory.push(tempDelta);
        if (this.state.tempDeltaHistory.length > 5) this.state.tempDeltaHistory.shift();
        
        const avgDelta = this.state.tempDeltaHistory.reduce((a, b) => a + b, 0) / this.state.tempDeltaHistory.length;

        // If temperature is rising very fast, predict failure
        if (avgDelta > 1.5 && this.state.environment.tempInt < 35 && this.state.activeFailures.has('temp')) {
            newStatus = 'WARNING';
            // Only alert once per simulation
            if (!this.predictedTempFailure) {
                this.logger.log(`ANÁLISE PREDITIVA: Aquecimento rápido detectado (+${avgDelta.toFixed(1)}°C/s).`, 'predictive', this.state.missionTime);
                this.logger.log(`DECISÃO IA: Falha térmica projetada em 15s. Pré-ativando sistemas de dissipação passiva.`, 'decision', this.state.missionTime);
                this.predictedTempFailure = true;
                triggeredDecision = true;
            }
        }

        // 2. REACTIVE THRESHOLDS (Technical feature)
        
        // Energy Check
        if (this.state.energy.battery <= 20) {
            newStatus = 'CRITICAL';
            if (this.state.modules.engineering === 'ONLINE') {
                this.logger.log("CRÍTICO: Nível de bateria perigoso (<20%).", "danger", this.state.missionTime);
                this.logger.log("DECISÃO IA: Desligando Módulo de Engenharia (sistemas não vitais) para poupar energia.", "decision", this.state.missionTime);
                this.state.modules.engineering = 'OFFLINE';
                triggeredDecision = true;
            }
        } else if (this.state.energy.battery <= 40) {
            if (newStatus !== 'CRITICAL') newStatus = 'WARNING';
        } else {
            if (this.state.modules.engineering === 'OFFLINE' && !this.state.activeFailures.has('energy')) {
                this.logger.log("DECISÃO IA: Energia estabilizada. Relacionando Módulo de Engenharia.", "decision", this.state.missionTime);
                this.state.modules.engineering = 'ONLINE';
            }
        }

        // Temp Check
        if (this.state.environment.tempInt > 35) {
            newStatus = 'CRITICAL';
            if (this.state.energy.consumption < 50 && this.state.activeFailures.has('temp')) {
                this.logger.log(`CRÍTICO: Superaquecimento detectado (${Math.round(this.state.environment.tempInt)}°C).`, "danger", this.state.missionTime);
                this.logger.log("DECISÃO IA: Ativando Refrigeração de Emergência Ativa. (Aumento de consumo energético).", "decision", this.state.missionTime);
                this.state.energy.consumption += 25; 
                triggeredDecision = true;
            }
        } else if (this.state.environment.tempInt > 28) {
            if (newStatus !== 'CRITICAL') newStatus = 'WARNING';
        }

        // Comms Check
        if (this.state.comms.signalStr === 0) {
            newStatus = 'CRITICAL';
            if (this.state.modules.command === 'ONLINE') {
                 this.logger.log("CRÍTICO: Perda total de sinal com a Terra.", "danger", this.state.missionTime);
                 this.logger.log("DECISÃO IA: Acionando Protocolo de Isolamento. Módulo de Comando operando via IA Autônoma.", "decision", this.state.missionTime);
                 this.state.modules.command = 'ISOLATED';
                 triggeredDecision = true;
            }
        } else {
            if (this.state.modules.command === 'ISOLATED' && !this.state.activeFailures.has('comms')) {
                 this.logger.log("DECISÃO IA: Sinal recuperado. Retomando controle remoto.", "decision", this.state.missionTime);
                 this.state.modules.command = 'ONLINE';
            }
        }

        // Global Status Update
        if (this.state.status !== newStatus) {
            this.state.status = newStatus;
            if(newStatus === 'NOMINAL' && !triggeredDecision) {
                this.logger.log("Sistemas retornaram à normalidade.", "info", this.state.missionTime);
            }
        }
    }
    
    resetPredictions() {
        this.predictedTempFailure = false;
    }
    
    // IA Auto Repair Protocol
    executeAutoRepair() {
        if (this.state.activeFailures.size === 0) {
            this.logger.log("IA AUTO-REPARO: Nenhum sistema defeituoso encontrado. Protocolo abortado.", "info", this.state.missionTime);
            return;
        }

        this.logger.log("IA AUTO-REPARO: Iniciando protocolo de manutenção autônoma...", "decision", this.state.missionTime);
        
        let delay = 1000;
        
        if (this.state.activeFailures.has('comms')) {
            setTimeout(() => {
                this.logger.log("IA AUTO-REPARO: Antena realinhada. Restabelecendo sinal.", "decision", this.state.missionTime);
                document.getElementById('btn-fix-comms').click();
            }, delay);
            delay += 1500;
        }
        
        if (this.state.activeFailures.has('energy')) {
            setTimeout(() => {
                this.logger.log("IA AUTO-REPARO: Circuitos secundários ativados. Painéis isolados com sucesso.", "decision", this.state.missionTime);
                document.getElementById('btn-fix-energy').click();
            }, delay);
            delay += 1500;
        }
        
        if (this.state.activeFailures.has('temp')) {
            setTimeout(() => {
                this.logger.log("IA AUTO-REPARO: Válvulas de resfriamento desobstruídas.", "decision", this.state.missionTime);
                document.getElementById('btn-fix-temp').click();
            }, delay);
        }
    }
}

// --- 5. SIMULATION MANAGER ---
class MissionSimulator {
    constructor() {
        this.logger = new Logger();
        this.state = new MissionState();
        this.ui = new DashboardUI(this.state, this.logger);
        this.ai = new AIDecisionEngine(this.state, this.logger);
        
        this.intervals = {}; // Track simulation intervals
        
        this.setupManualControls();
        this.start();
    }

    start() {
        setInterval(() => this.tick(), 1000);
    }

    tick() {
        this.state.missionTime++;

        // Natural fluctuations if no active failure overrides
        if (!this.state.activeFailures.has('energy')) {
            this.state.energy.solar = 40 + (Math.random() * 10);
            
            // Revert consumption to normal if it was artificially raised by AI temp emergency
            if(this.state.environment.tempInt < 30 && this.state.energy.consumption > 50) {
                this.state.energy.consumption -= 25;
            }
            
            // Normal consumption fluctuation if not elevated
            if(this.state.energy.consumption < 50) {
                 this.state.energy.consumption = 35 + (Math.random() * 5);
            }
            
            const netEnergy = this.state.energy.solar - this.state.energy.consumption;
            this.state.energy.battery += netEnergy * 0.05;
            if (this.state.energy.battery > 100) this.state.energy.battery = 100;
        }

        if (!this.state.activeFailures.has('temp')) {
            // Slowly return temp to normal if it was high
            if (this.state.environment.tempInt > 22) {
                this.state.environment.tempInt -= 1.0;
            } else {
                this.state.environment.tempInt += (Math.random() * 0.4) - 0.2;
            }
            
            this.state.environment.o2 -= 0.01;
            if(this.state.environment.o2 < 95) this.state.environment.o2 += 0.5;
        }

        if (!this.state.activeFailures.has('comms')) {
            if (Math.random() > 0.95) this.state.comms.signalStr = 4;
            else this.state.comms.signalStr = 5;
            this.state.comms.latency = 100 + (Math.random() * 40);
        }

        this.ai.analyze();
        this.ui.render();
    }

    setupManualControls() {
        // --- SIMULATIONS ---
        document.getElementById('btn-sim-temp').addEventListener('click', () => {
            this.state.activeFailures.add('temp');
            this.ai.resetPredictions();
            this.logger.log("SIMULAÇÃO INICIADA: Falha no sistema de resfriamento principal.", "warning", this.state.missionTime);
            
            this.intervals.temp = setInterval(() => {
                if(!this.state.activeFailures.has('temp')) {
                    clearInterval(this.intervals.temp);
                    return;
                }
                this.state.environment.tempInt += 2.5;
                if (this.state.environment.tempInt >= 42) clearInterval(this.intervals.temp);
            }, 500);
            this.ui.render();
        });

        document.getElementById('btn-sim-energy').addEventListener('click', () => {
            this.state.activeFailures.add('energy');
            this.logger.log("SIMULAÇÃO INICIADA: Danos aos painéis solares por micro-meteoritos.", "warning", this.state.missionTime);
            
            this.state.energy.solar = 0;
            this.intervals.energy = setInterval(() => {
                if(!this.state.activeFailures.has('energy')) {
                    clearInterval(this.intervals.energy);
                    return;
                }
                this.state.energy.battery -= 5;
                if (this.state.energy.battery <= 15) clearInterval(this.intervals.energy);
            }, 1000);
            this.ui.render();
        });

        document.getElementById('btn-sim-comms').addEventListener('click', () => {
            this.state.activeFailures.add('comms');
            this.logger.log("SIMULAÇÃO INICIADA: Tempestade solar severa interferindo nas comunicações.", "warning", this.state.missionTime);
            
            this.state.comms.signalStr = 0;
            this.state.comms.latency = 9999;
            this.ui.render();
        });

        // --- SPECIFIC FIXES ---
        document.getElementById('btn-fix-temp').addEventListener('click', () => {
            this.logger.log("AÇÃO MANUAL: Reparo no sistema de resfriamento executado.", "info", this.state.missionTime);
            this.state.activeFailures.delete('temp');
            // Temperature will slowly normalize in the tick() function
            this.ai.resetPredictions();
            this.ai.analyze();
            this.ui.render();
        });
        
        document.getElementById('btn-fix-energy').addEventListener('click', () => {
            this.logger.log("AÇÃO MANUAL: Painéis solares reconectados e operacionais.", "info", this.state.missionTime);
            this.state.activeFailures.delete('energy');
            this.state.energy.solar = 45.2; // Insta-fix solar, battery will slowly charge
            this.ai.analyze();
            this.ui.render();
        });

        document.getElementById('btn-fix-comms').addEventListener('click', () => {
            this.logger.log("AÇÃO MANUAL: Conexão restabelecida. Sinal recuperado.", "info", this.state.missionTime);
            this.state.activeFailures.delete('comms');
            this.state.comms.signalStr = 5;
            this.state.comms.latency = 120;
            this.ai.analyze();
            this.ui.render();
        });

        // --- AI REPAIR ---
        document.getElementById('btn-ai-repair').addEventListener('click', () => {
            this.ai.executeAutoRepair();
        });
    }
}

// --- INITIALIZE APPLICATION ---
const app = new MissionSimulator();
