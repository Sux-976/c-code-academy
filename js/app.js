let userProgress = {
    etapasConcluidas: [],
    totalFases: 12
};

let etapaAtualAtiva = null;
let blocosMontadosPeloAluno = [];

function init() {
    lucide.createIcons();
    recuperarProgressoSalvo();
    atualizarTelasDeProgresso();
    switchTab('inicio');
}

function switchTab(tabId) {
    const panes = ['pane-inicio', 'pane-curriculo'];
    const buttons = ['btn-tab-inicio', 'btn-tab-curriculo'];

    panes.forEach(p => document.getElementById(p).classList.add('hidden'));
    buttons.forEach(b => {
        document.getElementById(b).className = "px-4 py-2 text-sm font-bold flex items-center gap-2 transition-all rounded-lg text-brand-muted hover:text-white";
    });

    document.getElementById(`pane-${tabId}`).classList.remove('hidden');
    document.getElementById(`btn-tab-${tabId}`).className = "px-4 py-2 text-sm font-bold flex items-center gap-2 transition-all rounded-lg bg-brand-cardLight text-white";
}

function carregarConteudoCurso(index) {
    if (index > 0 && !userProgress.etapasConcluidas.includes(index - 1)) {
        alert("🔒 Nível Bloqueado! Resolva as etapas anteriores para liberar este conhecimento.");
        return;
    }

    etapaAtualAtiva = cursoDatabase[index];
    blocosMontadosPeloAluno = [];

    document.getElementById('conteudo-vazio').classList.add('hidden');
    document.getElementById('container-estudo').classList.remove('hidden');
    document.getElementById('desafio-feedback').classList.add('hidden');

    document.getElementById('curso-tag').innerText = etapaAtualAtiva.tag;
    document.getElementById('curso-titulo').innerText = etapaAtualAtiva.titulo;

    const divIntro = document.getElementById('modulo-introducao-texto');
    const divDesafio = document.getElementById('modulo-desafio-blocos');
    const footer = document.getElementById('action-bar-footer');

    if (etapaAtualAtiva.ehIntroducao) {
        divIntro.classList.remove('hidden');
        divDesafio.classList.add('hidden');
        divIntro.innerHTML = etapaAtualAtiva.conteudo;

        footer.innerHTML = `
            <button onclick="concluirIntroducao()" class="w-full py-3 bg-brand-success hover:bg-emerald-400 text-brand-bg font-black rounded-xl transition-all text-sm uppercase tracking-wider flex items-center justify-center gap-2">
                Concluir Introdução e Ir Para Nível 1 <i data-lucide="chevron-right" class="w-4 h-4"></i>
            </button>
        `;
    } else {
        divIntro.classList.add('hidden');
        divDesafio.classList.remove('hidden');
        document.getElementById('curso-explicacao').innerText = etapaAtualAtiva.explicacao;
        document.getElementById('workspace-blocos').innerHTML = `<div id="work-placeholder" class="text-[11px] text-brand-muted font-mono text-center my-auto">Monte o script clicando nos blocos de código abaixo...</div>`;

        renderizarPoolDeOpcoes(etapaAtualAtiva.blocos);

        footer.innerHTML = `
            <button onclick="resetarBlocosDesafio()" class="flex-1 py-3 bg-brand-cardLight border border-brand-border text-brand-muted font-bold rounded-xl text-xs uppercase tracking-wider">Resetar</button>
            <button onclick="validarDesafioAtual()" class="flex-1 py-3 bg-brand-accent hover:bg-sky-400 text-brand-bg font-black rounded-xl text-xs uppercase tracking-wider">Verificar Compilação</button>
        `;
    }
    lucide.createIcons();
}

function concluirIntroducao() {
    if (!userProgress.etapasConcluidas.includes(0)) {
        userProgress.etapasConcluidas.push(0);
        salvarProgressoLocal();
        atualizarTelasDeProgresso();
    }
    carregarConteudoCurso(1);
}

function renderizarPoolDeOpcoes(blocosArray) {
    const pool = document.getElementById('pool-blocos');
    pool.innerHTML = '';
    const misturados = [...blocosArray].sort(() => Math.random() - 0.5);

    misturados.forEach(bloco => {
        const btn = document.createElement('button');
        btn.id = `option-btn-${bloco.id}`;
        btn.className = "bg-brand-card border border-brand-border p-3 rounded-xl font-mono text-xs text-left text-brand-accent hover:border-brand-accent hover:bg-brand-cardLight transition-all";
        btn.innerText = bloco.text;
        btn.onclick = () => adicionarBlocoAoWorkspace(bloco);
        pool.appendChild(btn);
    });
}

function adicionarBlocoAoWorkspace(bloco) {
    if (blocosMontadosPeloAluno.find(b => b.id === bloco.id)) return;

    blocosMontadosPeloAluno.push(bloco);
    document.getElementById(`option-btn-${bloco.id}`).classList.add('opacity-25', 'pointer-events-none');

    const ph = document.getElementById('work-placeholder');
    if (ph) ph.remove();

    const ws = document.getElementById('workspace-blocos');
    const bDiv = document.createElement('div');
    bDiv.className = "bg-brand-cardLight border border-brand-accent/40 p-2 rounded-lg font-mono text-xs text-white shadow-inner";
    bDiv.innerText = bloco.text;
    ws.appendChild(bDiv);
}

function resetarBlocosDesafio() {
    if (etapaAtualAtiva) carregarConteudoCurso(etapaAtualAtiva.id);
}

function validarDesafioAtual() {
    const feedback = document.getElementById('desafio-feedback');
    feedback.classList.remove('hidden');

    if (blocosMontadosPeloAluno.length < etapaAtualAtiva.blocos.length) {
        feedback.className = "p-3 rounded-xl text-xs font-mono bg-brand-primary/10 border border-brand-primary text-brand-primary";
        feedback.innerHTML = "❌ Código incompleto! Ordene todas as linhas disponíveis.";
        return;
    }

    let sequenciaPerfeita = true;
    for (let i = 0; i < blocosMontadosPeloAluno.length; i++) {
        if (blocosMontadosPeloAluno[i].ordem !== i) {
            sequenciaPerfeita = false;
            break;
        }
    }

    if (sequenciaPerfeita) {
        feedback.className = "p-3 rounded-xl text-xs font-mono bg-brand-success/10 border border-brand-success text-brand-success";
        feedback.innerHTML = "🎉 Compilado com sucesso! Próxima etapa liberada no mapa.";

        if (!userProgress.etapasConcluidas.includes(etapaAtualAtiva.id)) {
            userProgress.etapasConcluidas.push(etapaAtualAtiva.id);
            salvarProgressoLocal();
            atualizarTelasDeProgresso();
        }
    } else {
        feedback.className = "p-3 rounded-xl text-xs font-mono bg-brand-primary/10 border border-brand-primary text-brand-primary";
        feedback.innerHTML = "❌ Erro de compilação! Verifique o encadeamento das chaves ou das variáveis.";
    }
}

function atualizarTelasDeProgresso() {
    const concluidas = userProgress.etapasConcluidas.length;
    const porcentagemFinal = Math.round((concluidas / userProgress.totalFases) * 100);

    document.getElementById('nav-progress-text').innerText = `${porcentagemFinal}% concluído`;
    document.getElementById('nav-progress-bar').style.width = `${porcentagemFinal}%`;
    document.getElementById('card-progress-percent').innerText = `${porcentagemFinal}%`;
    document.getElementById('card-progress-bar').style.width = `${porcentagemFinal}%`;
    document.getElementById('stat-lessons-read').innerText = `${concluidas} / ${userProgress.totalFases}`;

    for (let i = 1; i < userProgress.totalFases; i++) {
        const line = document.getElementById(`line-${i-1}`);
        const node = document.getElementById(`node-${i}`);
        const txt = document.getElementById(`node-text-${i}`);

        if (userProgress.etapasConcluidas.includes(i - 1)) {
            if (line) line.className = "w-0.5 h-6 bg-brand-accent my-0.5";
            if (node) {
                node.className = "w-12 h-12 rounded-full bg-brand-accent text-brand-bg flex items-center justify-center font-black text-sm shadow-lg border-4 border-brand-bg relative z-10 hover:scale-105 active:scale-95 transition-all";
                node.classList.remove('bg-brand-card', 'border-brand-border', 'text-brand-muted');
                node.innerHTML = i;
            }
            if (txt) txt.className = "text-[10px] font-bold text-white mt-1 text-center";
        }
    }

    let moduloAtual = 0;
    if (concluidas >= 9) moduloAtual = 3;
    else if (concluidas >= 6) moduloAtual = 2;
    else if (concluidas >= 3) moduloAtual = 1;

    const wl = document.getElementById('welcome-level-text');
    const wTitle = document.getElementById('welcome-title-text');
    const wDesc = document.getElementById('welcome-desc-text');
    const rk = document.getElementById('stat-rank-text');

    if (porcentagemFinal === 100) {
        wl.innerText = "🏆 CURSO CONCLUÍDO // PARABÉNS";
        wTitle.innerText = "Você é um Mestre em C!";
        wDesc.innerText = "Dominou a sintaxe, ponteiros e estruturas complexas. Pronto para o mercado ou projetos de baixo nível.";
        rk.innerText = "Desenvolvedor Avançado";
    } else if (moduloAtual === 3) {
        wl.innerText = "MÓDULO 4 // ESTRUTURAS AVANÇADAS";
        wTitle.innerText = "Falta pouco para o topo!";
        wDesc.innerText = "Você está aprendendo a gerenciar memória manualmente com Malloc e persistir dados em arquivos permanentes.";
        rk.innerText = "Especialista";
    } else if (moduloAtual === 2) {
        wl.innerText = "MÓDULO 3 // FUNÇÕES E PONTEIROS";
        wTitle.innerText = "Entrando no coração do Hardware";
        wDesc.innerText = "Aprenda a criar funções limpas e gerenciar endereços de memória diretamente utilizando ponteiros.";
        rk.innerText = "Intermediário Avançado";
    } else if (moduloAtual === 1) {
        wl.innerText = "MÓDULO 2 // REPETIÇÕES E ARRAYS";
        wTitle.innerText = "Automação e Estruturas de Dados";
        wDesc.innerText = "Criando repetições eficientes com laços for/while e gerenciando múltiplos registros através de vetores.";
        rk.innerText = "Intermediário";
    } else {
        wl.innerText = "MÓDULO 1 // FUNDAMENTOS BÁSICOS";
        wTitle.innerText = "Primeiros passos no C";
        wDesc.innerText = "Entendendo a estrutura fundamental, exibição de dados e condicionais de tomadas de decisão.";
        rk.innerText = "Iniciante";
    }

    const m0 = document.getElementById('mod-status-0');
    if (concluidas >= 3) { m0.innerText = "Concluído"; m0.className = "text-[10px] bg-brand-success/20 px-2 py-0.5 rounded font-bold text-brand-success"; }
    else { m0.innerText = "Em progresso"; m0.className = "text-[10px] bg-brand-accent/20 px-2 py-0.5 rounded font-bold text-brand-accent"; }

    const m1 = document.getElementById('mod-status-1');
    if (concluidas >= 6) { m1.innerText = "Concluído"; m1.className = "text-[10px] bg-brand-success/20 px-2 py-0.5 rounded font-bold text-brand-success"; }
    else if (concluidas >= 3) { m1.innerText = "Em progresso"; m1.className = "text-[10px] bg-brand-accent/20 px-2 py-0.5 rounded font-bold text-brand-accent"; }
    else { m1.innerText = "Bloqueado"; m1.className = "text-[10px] bg-brand-border px-2 py-0.5 rounded font-bold text-brand-muted"; }

    const m2 = document.getElementById('mod-status-2');
    if (concluidas >= 9) { m2.innerText = "Concluído"; m2.className = "text-[10px] bg-brand-success/20 px-2 py-0.5 rounded font-bold text-brand-success"; }
    else if (concluidas >= 6) { m2.innerText = "Em progresso"; m2.className = "text-[10px] bg-brand-accent/20 px-2 py-0.5 rounded font-bold text-brand-accent"; }
    else { m2.innerText = "Bloqueado"; m2.className = "text-[10px] bg-brand-border px-2 py-0.5 rounded font-bold text-brand-muted"; }

    const m3 = document.getElementById('mod-status-3');
    if (porcentagemFinal === 100) { m3.innerText = "Concluído"; m3.className = "text-[10px] bg-brand-success/20 px-2 py-0.5 rounded font-bold text-brand-success"; }
    else if (concluidas >= 9) { m3.innerText = "Em progresso"; m3.className = "text-[10px] bg-brand-accent/20 px-2 py-0.5 rounded font-bold text-brand-accent"; }
    else { m3.innerText = "Bloqueado"; m3.className = "text-[10px] bg-brand-border px-2 py-0.5 rounded font-bold text-brand-muted"; }
}

function salvarProgressoLocal() {
    localStorage.setItem('ccode_percurso_data', JSON.stringify(userProgress));
}

function recuperarProgressoSaved() {
    const dados = localStorage.getItem('ccode_percurso_data');
    if (dados) {
        const parsed = JSON.parse(dados);
        if(parsed && Array.isArray(parsed.etapasConcluidas)) {
            userProgress = parsed;
        }
    }
}

userProgress.totalFases = 12;
recuperarProgressoSalvo = recuperarProgressoSaved;

window.onload = init;