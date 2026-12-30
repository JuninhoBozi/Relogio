# Exercício de JavaScript | Relógio

Este exercício foi desenvolvido como parte da lista de atividades propostas pelo professor **Gustavo Guanabara**, do canal [Curso em Vídeo](https://www.youtube.com/@CursoemVideo), com o objetivo de praticar e consolidar os conhecimentos em JavaScript.

## Sobre o projeto

O projeto consiste basicamente em exibir o horário atual do sistema, apresentando horas, minutos e segundos. O dia é dividido em três períodos: das 6h às 11h59 (manhã), das 12h às 18h59 (tarde) e das 19h às 5h59 (noite).

De acordo com o período identificado, a imagem ilustrativa e a cor de fundo da página são alteradas automaticamente, proporcionando uma interface dinâmica que acompanha o horário atual.

## Visualização do projeto

O projeto apresenta três variações visuais, que correspondem aos diferentes períodos do dia:

### Manhã

![Visualização do período da manhã](screenshots/manha.png)

### Tarde

![Visualização do período da tarde](screenshots/tarde.png)

### Noite

![Visualização do período da noite](screenshots/noite.png)

## Conhecimentos praticados

Durante o desenvolvimento deste exercício, foi possível praticar e consolidar alguns conceitos importantes que poderão ser utilizados em projetos futuros.

- **Manipulação de datas:** utilização do construtor `new Date()` para obter o horário atual e dos métodos `getHours()`, `getMinutes()` e `getSeconds()` para consultar horas, minutos e segundos.
- **Estruturas condicionais:** aplicação de `if`, `else if` e `else` para verificar o período do dia e implementar as alterações correspondentes na imagem e na cor de fundo.
- **Criação de funções:** utilização de funções para organizar e executar um conjunto de comandos quando são chamadas.
- **Manipulação de strings:** uso dos métodos `.toString()` e `.padStart()` para converter os valores numéricos em strings e formatar a exibição do relógio com dois dígitos.
- **setInterval():** utilização do método para executar a função responsável pela atualização do relógio em intervalos de um segundo.

## Desafios encontrados

Inicialmente, o exercício consistia apenas em utilizar o horário do sistema para alterar a cor de fundo e a imagem correspondente ao período do dia. Entretanto, tomei a liberdade de implementar algumas funcionalidades adicionais para deixar o projeto mais dinâmico.

Após finalizar o exercício proposto, percebi que a mudança de período só acontecia ao atualizar a página e que o relógio exibia apenas as horas. Então, decidi adicionar os minutos e segundos utilizando os métodos `getMinutes()` e `getSeconds()`, além do `getHours()`, que já estava presente no código.

Para formatar os valores com dois dígitos, utilizei o método `.padStart(2, '0')`. Porém, como esse método funciona apenas com strings, também precisei utilizar `.toString()` para converter os valores numéricos antes da formatação.

Outro desafio que me prendeu por um bom tempo foi a implementação do `setInterval()`. Apesar de ser um método relativamente simples, inicialmente não conseguia visualizar como aplicá-lo corretamente no meu código.

Nas primeiras versões, o código estava um pouco desorganizado, com a consulta do horário em uma função e as demais funcionalidades fora dela. Foi então que decidi reorganizar a estrutura e centralizar todas as operações em uma única função. Dessa forma, pude utilizar o `setInterval()` para chamar essa função novamente a cada segundo, mantendo o relógio e as alterações da interface sempre atualizados.

## Como executar

[Acessar o projeto](https://juninhobozi.github.io/Relogio)

## Considerações finais

Este exercício foi uma boa oportunidade para colocar em prática alguns conceitos de JavaScript. Além de consolidar os conhecimentos adquiridos, também decidi ir além do que foi proposto inicialmente, implementando funcionalidades adicionais e enfrentando novos desafios durante o desenvolvimento.
