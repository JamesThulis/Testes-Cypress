Funcionalidade: Login no site Adopet

Cenário: Login no sistema com sucesso

Passos:

O usuário acessa a página de login.
O usuário insere seu email e senha "Senha123" nos campos correspondentes.

Resultados Esperados:

O sistema autentica as credencias fornecidas.
O sistema redireciona o usuário para a página "/home".

Funcionalidade: Login no site Adopet

Cenário: Falha no login do sistema

Passos:

1 - O usuário acessa a página de login.
2 - O usuário insere um e-mail e senha fora do padrão aceito nos campos correspondentes.
3 - O usuário clica no botão "Entrar".

Resultados Esperados:

O sistema valida as credenciais fornecidas.
O sistema exibe mensagens de erro específicas para o e-mail e senha inseridos incorretamente, como: "Por favor, verifique o e-mail digitado" e/ou "A senha deve conter pelo menos uma letra maiúscula, um número e ter entre 6 e 15 caracteres".
Regra de Negócio:

O e-mail deve ter um formato válido.
A senha deve conter pelo menos uma letra maiúscula, um número e ter entre 6 e 15 caracteres