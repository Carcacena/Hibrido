CREATE TABLE cliente (

    id BIGINT AUTO_INCREMENT PRIMARY KEY,

    cadastro_base_id BIGINT NOT NULL,

    CONSTRAINT fk_cliente_cadastro_base
        FOREIGN KEY (cadastro_base_id)
        REFERENCES cadastro_base(id)

);