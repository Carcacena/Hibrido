CREATE TABLE lixeira_geral (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    modulo VARCHAR(50) NOT NULL,
    id_original BIGINT NOT NULL,
    titulo_resumo VARCHAR(255) NOT NULL,
    subtitulo_resumo VARCHAR(255),
    valor_total DECIMAL(15,2),
    dados_json LONGTEXT NOT NULL,
    data_exclusao DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

ALTER TABLE entrada_movimento
    DROP FOREIGN KEY fk_entrada_movimento_entrada;

ALTER TABLE entrada_movimento
    ADD CONSTRAINT fk_entrada_movimento_entrada
    FOREIGN KEY (entrada_id) REFERENCES entrada(id)
    ON DELETE CASCADE;
