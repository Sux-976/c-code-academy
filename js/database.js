// Banco de dados do percurso do curso (12 Etapas - Do Zero ao Avançado)
const cursoDatabase = [
    // === MÓDULO 1: FUNDAMENTOS ===
    {
        id: 0,
        tag: "M1 // Introdução",
        titulo: "Bem-vindo à C-code Academy!",
        ehIntroducao: true,
        conteudo: `
            <div class="space-y-4 text-sm leading-relaxed text-brand-text">
                <div class="bg-brand-bg/60 p-4 rounded-xl border border-brand-border/40">
                    <h4 class="text-brand-accent font-bold mb-1">Como o C nasceu?</h4>
                    <p>Criado em 1972 por Dennis Ritchie nos laboratórios Bell para reescrever o UNIX. Ele roda direto no hardware.</p>
                </div>
                <div class="bg-brand-bg/60 p-4 rounded-xl border border-brand-border/40">
                    <h4 class="text-brand-accent font-bold mb-1">Por que começar por ele?</h4>
                    <p>O C te obriga a entender a memória RAM. Quem aprende C domina a lógica estrutural profunda e aprende qualquer outra linguagem facilmente.</p>
                </div>
            </div>
        `
    },
    {
        id: 1,
        tag: "M1 // Estrutura",
        titulo: "Como começar um arquivo .c",
        ehIntroducao: false,
        explicacao: "Todo programa em C precisa da biblioteca padrão stdio.h e da função principal main.",
        blocos: [
            { id: "m1_1", text: "#include <stdio.h>", ordem: 0 },
            { id: "m1_2", text: "int main() {", ordem: 1 },
            { id: "m1_3", text: "    return 0;", ordem: 2 },
            { id: "m1_4", text: "}", ordem: 3 }
        ]
    },
    {
        id: 2,
        tag: "M1 // Condições",
        titulo: "Tomada de Decisões (If e Else)",
        ehIntroducao: false,
        explicacao: "O 'if' testa uma condição. Se for falsa, o fluxo vai direto para o 'else'.",
        blocos: [
            { id: "m1_5", text: "int x = 10;", ordem: 0 },
            { id: "m1_6", text: "if (x > 5) {", ordem: 1 },
            { id: "m1_7", text: "    x = 0;", ordem: 2 },
            { id: "m1_8", text: "}", ordem: 3 }
        ]
    },

    // === MÓDULO 2: REPETIÇÕES E ARRAYS ===
    {
        id: 3,
        tag: "M2 // Loops",
        titulo: "Estruturas de Repetição (While)",
        ehIntroducao: false,
        explicacao: "O loop 'while' repete um bloco de código enquanto a condição entre parênteses for verdadeira.",
        blocos: [
            { id: "m2_1", text: "int c = 0;", ordem: 0 },
            { id: "m2_2", text: "while (c < 3) {", ordem: 1 },
            { id: "m2_3", text: "    c++;", ordem: 2 },
            { id: "m2_4", text: "}", ordem: 3 }
        ]
    },
    {
        id: 4,
        tag: "M2 // Loops Contados",
        titulo: "Dominando o Loop For",
        ehIntroducao: false,
        explicacao: "O loop 'for' agrupa a inicialização, a condição e o incremento em uma única linha lógica.",
        blocos: [
            { id: "m2_5", text: "int i;", ordem: 0 },
            { id: "m2_6", text: "for(i=0; i<5; i++) {", ordem: 1 },
            { id: "m2_7", text: '    printf("%d", i);', ordem: 2 },
            { id: "m2_8", text: "}", ordem: 3 }
        ]
    },
    {
        id: 5,
        tag: "M2 // Vetores",
        titulo: "Armazenando Listas (Arrays/Vetores)",
        ehIntroducao: false,
        explicacao: "Vetores guardam múltiplos valores do mesmo tipo. O primeiro índice de um array é sempre 0.",
        blocos: [
            { id: "m2_9", text: "int notas[3];", ordem: 0 },
            { id: "m2_10", text: "notas[0] = 10;", ordem: 1 },
            { id: "m2_11", text: "notas[1] = 7;", ordem: 2 },
            { id: "m2_12", text: "notas[2] = 8;", ordem: 3 }
        ]
    },

    // === MÓDULO 3: FUNÇÕES E PONTEIROS ===
    {
        id: 6,
        tag: "M3 // Modularização",
        titulo: "Criando Suas Próprias Funções",
        ehIntroducao: false,
        explicacao: "Funções evitam repetição de código. Elas recebem parâmetros e podem retornar um valor.",
        blocos: [
            { id: "m3_1", text: "int somar(int a, int b) {", ordem: 0 },
            { id: "m3_2", text: "    return a + b;", ordem: 1 },
            { id: "m3_3", text: "}", ordem: 2 }
        ]
    },
    {
        id: 7,
        tag: "M3 // Memória",
        titulo: "Introdução a Ponteiros",
        ehIntroducao: false,
        explicacao: "Ponteiros são variáveis que armazenam o endereço de memória de OUTRA variável. Usa-se o '*'.",
        blocos: [
            { id: "m3_4", text: "int preco = 50;", ordem: 0 },
            { id: "m3_5", text: "int *ptr;", ordem: 1 },
            { id: "m3_6", text: "ptr = &preco;", ordem: 2 }
        ]
    },
    {
        id: 8,
        tag: "M3 // Referência",
        titulo: "Modificando Valores com Ponteiros",
        ehIntroducao: false,
        explicacao: "Ao acessar um ponteiro com '*', você altera diretamente o valor na memória RAM do computador.",
        blocos: [
            { id: "m3_7", text: "int n = 5;", ordem: 0 },
            { id: "m3_8", text: "int *p = &n;", ordem: 1 },
            { id: "m3_9", text: "*p = 20;", ordem: 2 }
        ]
    },

    // === MÓDULO 4: AVANÇADO (ESTRUTURAS E ARQUIVOS) ===
    {
        id: 9,
        tag: "M4 // Objetos do C",
        titulo: "Criando Tipos de Dados com Structs",
        ehIntroducao: false,
        explicacao: "Uma 'struct' agrupa variáveis de tipos diferentes sob um único nome (como uma ficha cadastral).",
        blocos: [
            { id: "m4_1", text: "struct Aluno {", ordem: 0 },
            { id: "m4_2", text: "    int id;", ordem: 1 },
            { id: "m4_3", text: "    float nota;", ordem: 2 },
            { id: "m4_4", text: "};", ordem: 3 }
        ]
    },
    {
        id: 10,
        tag: "M4 // Alocação",
        titulo: "Alocação Dinâmica com Malloc",
        ehIntroducao: false,
        explicacao: "A função 'malloc' reserva memória em tempo de execução. Fundamental para criar estruturas dinâmicas.",
        blocos: [
            { id: "m4_5", text: "int *v;", ordem: 0 },
            { id: "m4_6", text: "v = (int*) malloc(5 * sizeof(int));", ordem: 1 },
            { id: "m4_7", text: "free(v);", ordem: 2 }
        ]
    },
    {
        id: 11,
        tag: "M4 // Persistência",
        titulo: "Salvando Dados em Arquivos (.txt)",
        ehIntroducao: false,
        explicacao: "Para não perder os dados ao fechar o programa, usamos 'fopen' para gravar dados direto no disco rígido.",
        blocos: [
            { id: "m4_8", text: "FILE *arq;", ordem: 0 },
            { id: "m4_9", text: 'arq = fopen("dados.txt", "w");', ordem: 1 },
            { id: "m4_10", text: "fprintf(arq, \"Sucesso!\");", ordem: 2 },
            { id: "m4_11", text: "fclose(arq);", ordem: 3 }
        ]
    }
];