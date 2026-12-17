CREATE TABLE cadastro_base (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(150) NOT NULL,
    documento VARCHAR(20) NOT NULL UNIQUE,
    tipo_pessoa CHAR(1) NOT NULL DEFAULT 'J',
    inscricao_estadual VARCHAR(15) NULL,
    email VARCHAR(100),
    telefone VARCHAR(20),
    cep VARCHAR(15) NOT NULL,
    logradouro VARCHAR(150) NOT NULL,
    numero VARCHAR(20) NOT NULL,
    complemento VARCHAR(100),
    bairro VARCHAR(80) NOT NULL,
    cidade VARCHAR(100) NOT NULL,
    uf VARCHAR(2) NOT NULL
);
