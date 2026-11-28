# Meu Saldo — Etapa 2

Aplicativo mobile de controle financeiro pessoal para a comunidade, baseado no protótipo em HTML/CSS da primeira etapa. Desenvolvido em JavaScript, React Native e Expo, com armazenamento local AsyncStorage.

## Funcionalidades
- Registro de entradas e saídas, com descrição, categoria, valor e data.
- Resumo financeiro, histórico e exclusão de lançamentos.
- Validação dos campos e persistência local dos dados.

## Organização dos arquivos
- `App.js`: interface atualizada (Entrada/Saída).
- `src/financeiro.js`: regras de negócio e cálculos em centavos.
- `test/financeiro.test.cjs`: testes automatizados.
- `evidencias/`: saídas do ciclo TDD, cobertura e regressão.
- `prototipo-original.html`: versão inicial visual.
- `mobile/`: projeto Expo efetivamente configurado no computador, quando publicado.

## Execução
Instale Node.js LTS. Se a pasta `mobile` já estiver configurada, execute `npm install` e `npx expo start` dentro dela. Abra o QR Code com Expo Go compatível com o SDK instalado.

Se a pasta `mobile` ainda não existir, no Windows execute `instalar.bat` na raiz para criar o projeto Expo e copiar os arquivos. O instalador depende da internet e da compatibilidade entre SDK e Expo Go. A configuração efetivamente utilizada para o APK deve ser preservada na pasta `mobile`.

## Testes
Na raiz do projeto:

```sh
node --test test/financeiro.test.cjs
node --test --experimental-test-coverage test/financeiro.test.cjs
```

Os registros originais indicam dez testes aprovados ao final do ciclo TDD e na regressão. A cobertura da lógica financeira foi de 100% das linhas e 91,30% das ramificações. Não se trata da cobertura de toda a aplicação.

## Validação
A interface foi executada e testada em um iPhone 14 com Expo Go. Foram registrados entrada de R$ 2.800,00, saída de R$ 180,00 e saldo de R$ 2.620,00. Foram verificadas a exclusão, a validação dos campos e a persistência após reabertura. Três usuários responderam a um questionário. O retorno sobre a palavra Receita motivou a alteração visual para Entrada e Saída.

Não há testes automatizados da interface nem validação documentada da instalação independente em Android. O armazenamento local não é criptografado; não utilize dados financeiros pessoais para demonstração.

## Executável Android
O APK, quando a compilação EAS for concluída, deve ser disponibilizado em Releases no repositório. A publicação do APK é independente da publicação do código-fonte. Não publique node_modules, .expo, credenciais ou chaves de assinatura.
