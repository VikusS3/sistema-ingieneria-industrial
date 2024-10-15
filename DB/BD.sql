CREATE TABLE `programas` (
  `id_programa` int PRIMARY KEY AUTO_INCREMENT,
  `codigo` varchar(10) NOT NULL,
  `nombre_programa` varchar(100) NOT NULL,
  `descripcion` text
);

CREATE TABLE `delegados` (
  `id_delegado` int PRIMARY KEY AUTO_INCREMENT,
  `nombres` varchar(100) NOT NULL,
  `dni` varchar(15) NOT NULL,
  `celular` varchar(15) NOT NULL,
  `correo` varchar(255) NOT NULL
);

CREATE TABLE `cursos` (
  `id_curso` int PRIMARY KEY AUTO_INCREMENT,
  `nombre_curso` varchar(100) NOT NULL,
  `ciclo` int NOT NULL,
  `seccion` varchar(2) NOT NULL,
  `creditaje` int NOT NULL,
  `dias` ENUM(Lunes,Martes,Miércoles,Jueves,Viernes,Sábado,Domingo) NOT NULL,
  `id_programa` int NOT NULL,
  `id_delegado` int NOT NULL
);

CREATE TABLE `silabus` (
  `id_silabus` int PRIMARY KEY AUTO_INCREMENT,
  `id_docente` int NOT NULL,
  `id_programa` int NOT NULL,
  `id_curso` int NOT NULL,
  `id_semestre` int NOT NULL,
  `entregado` bool DEFAULT false
);

CREATE TABLE `aulas` (
  `id_aula` int PRIMARY KEY AUTO_INCREMENT,
  `nombre_aula` varchar(50) NOT NULL,
  `capacidad` int
);

CREATE TABLE `docentes` (
  `id_docente` int PRIMARY KEY AUTO_INCREMENT,
  `nombres` varchar(100) NOT NULL,
  `apellidos` varchar(100) NOT NULL,
  `biografia` text,
  `grado_academico` varchar(100) NOT NULL,
  `dni` varchar(15) NOT NULL,
  `celular` varchar(15),
  `correo` varchar(100) NOT NULL,
  `cumpleaños` date,
  `estado` enum(activo,inactivo) DEFAULT 'activo'
);

CREATE TABLE `semestres` (
  `id_semestre` int PRIMARY KEY AUTO_INCREMENT,
  `semestre` varchar(10) NOT NULL,
  `inicio_semestre` date NOT NULL,
  `fin_semestre` date NOT NULL
);

CREATE TABLE `horarios` (
  `id_horario` int PRIMARY KEY AUTO_INCREMENT,
  `id_docente` int NOT NULL,
  `id_curso` int NOT NULL,
  `id_aula` int NOT NULL,
  `id_semestre` int NOT NULL,
  `dia_semana` enum(Lunes,Martes,Miércoles,Jueves,Viernes,Sábado,Domingo) NOT NULL,
  `modalidad` enum(presencial,virtual) DEFAULT 'presencial',
  `hora_inicio` time NOT NULL,
  `hora_fin` time NOT NULL,
  `estado` enum(pendiente,en_curso,finalizado) DEFAULT 'pendiente'
);

ALTER TABLE `cursos` ADD FOREIGN KEY (`id_programa`) REFERENCES `programas` (`id_programa`);

ALTER TABLE `cursos` ADD FOREIGN KEY (`id_delegado`) REFERENCES `delegados` (`id_delegado`);

ALTER TABLE `silabus` ADD FOREIGN KEY (`id_docente`) REFERENCES `docentes` (`id_docente`);

ALTER TABLE `silabus` ADD FOREIGN KEY (`id_programa`) REFERENCES `programas` (`id_programa`);

ALTER TABLE `silabus` ADD FOREIGN KEY (`id_curso`) REFERENCES `cursos` (`id_curso`);

ALTER TABLE `silabus` ADD FOREIGN KEY (`id_semestre`) REFERENCES `semestres` (`id_semestre`);

ALTER TABLE `horarios` ADD FOREIGN KEY (`id_docente`) REFERENCES `docentes` (`id_docente`);

ALTER TABLE `horarios` ADD FOREIGN KEY (`id_curso`) REFERENCES `cursos` (`id_curso`);

ALTER TABLE `horarios` ADD FOREIGN KEY (`id_aula`) REFERENCES `aulas` (`id_aula`);

ALTER TABLE `horarios` ADD FOREIGN KEY (`id_semestre`) REFERENCES `semestres` (`id_semestre`);

ALTER TABLE `aulas` ADD FOREIGN KEY (`capacidad`) REFERENCES `aulas` (`nombre_aula`);
