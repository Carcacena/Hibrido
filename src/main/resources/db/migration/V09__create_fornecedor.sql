CREATE TABLE fornecedor (

    id BIGINT AUTO_INCREMENT PRIMARY KEY,

    cadastro_base_id BIGINT NOT NULL,

    CONSTRAINT fk_fornecedor_cadastro_base
        FOREIGN KEY (cadastro_base_id)
        REFERENCES cadastro_base(id)

);