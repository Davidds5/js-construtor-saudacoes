export function traduzir(mensagem){
    const dicionarioPt = {
    "Good morning": "Bom dia",
    "Good afternoon": "Boa tarde",
    "Good evening": "Boa noite"
    }
    return dicionarioPt[mensagem] || mensagem
    
    
}