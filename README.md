# API REST - Prueba Técnica Esri Colombia

## Tecnologías utilizadas

- **NestJS** 
- **TypeORM** 
- **SQLite** 
- **Swagger** 

## Cómo correrlo localmente

Primero clona el repositorio e instalar las dependencias:
```bash
git clone (https://github.com/Juli2030/api_esri)
cd api_prueba_esri
npm install
```

Luego ejecuta el servidor :
```bash
npm run start:dev
```


| Entidad | Operación | Ruta |
|---------|-----------|------|
| Usuarios | Listar / Crear | `GET POST /usuarios` |
| Usuarios | Ver / Editar / Eliminar | `GET PATCH DELETE /usuarios/:id` |
| Perfiles | Listar / Crear | `GET POST /perfiles` |
| Perfiles | Ver / Editar / Eliminar | `GET PATCH DELETE /perfiles/:id` |
| Cursos | Listar / Crear | `GET POST /cursos` |
| Cursos | Ver / Editar / Eliminar | `GET PATCH DELETE /cursos/:id` |
| Estudiantes | Listar / Crear | `GET POST /estudiantes` |
| Estudiantes | Inscribir en curso | `POST /estudiantes/:id/inscribir/:cursoId` |
| Estudiantes | Desinscribir de curso | `DELETE /estudiantes/:id/desinscribir/:cursoId` |



## Demo desplegada

[https://TU-APP.onrender.com](https://api-esri-5q5v.onrender.com)
