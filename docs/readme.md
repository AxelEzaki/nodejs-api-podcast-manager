# Podcast Manager

### Descrição
Um app, estilo Netflix, aonde possa centralizar diferentes episódios de podcasts separados por categoria

### Domínio
Podcasts feitos em vídeo

### Features
- Listar episódios de podcasts em sessões de categorias
    - [ saúde, fitness, mentalidade, humor ]
- Filtrar episódios por nome de podcast

### Como
##### Listar episódios de podcasts em sessões de categorias:
Retornar em uma API REST, em json: nome do PodCast, nome do episódio, Imagem da Capa, link do vídeo, categoria

```js
    {
        podcastName: "flow",
        episode: "CBUM - Flow #319",
        videoId: "pQSuQmUfS30",
        cover: "https://i.ytimg.com/vi/pQSuQmUfS30/maxresdefault.jpg",
        link: "https://www.youtube.com/watch?v=pQSuQmUfS30",
        category: [ "saúde", "fitness" ]
    },
    {
        podcastName: "flow",
        episode: "RUBENS BARRICHELLO - Flow #339",
        videoId: "4KDGTdiOV4I",
        cover: "https://i.ytimg.com/vi/4KDGTdiOV4I/maxresdefault.jpg",
        link: "https://www.youtube.com/watch?v=4KDGTdiOV4I",
        category: [ "esporte" ]
    }
```
