-- Criar banco de dados
CREATE DATABASE loja_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE loja_db;

-- =========================
-- Tabela: produtos
-- =========================
CREATE TABLE produtos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(150) NOT NULL,
  descricao TEXT,
  preco DECIMAL(10,2) NOT NULL,
  quantidade_estoque INT DEFAULT 0,
  status BOOLEAN DEFAULT TRUE,
  destaque BOOLEAN DEFAULT FALSE,
  marca VARCHAR(100),
  modelo VARCHAR(100),
  garantia_meses INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
 
 
create table categorias (
id INT auto_increment primary key,
nome varchar(150) not null,
descricao text
);

ALTER TABLE produtos add column id_categoria INT;
ALTER TABLE produtos ADD CONSTRAINT fk_produto_categorias
FOREIGN KEY produtos(id_categoria) REFERENCES categorias(id);


SELECT * FROM Produtos;
INSERT INTO categorias(
nome, descricao
)VALUES
('Informática', 'Produtos de informática'),
('Eletrônicos', 'Produtos eletrônicos'),
('Acessórios', 'Acessórios diversos');


INSERT INTO produtos (
  nome, descricao, preco, quantidade_estoque,
  marca, modelo, garantia_meses, destaque
) VALUES
('Notebook Dell', 'Notebook para uso profissional', 3500.00, 10, 'Dell', 'Inspiron', 12, 1),
('Mouse Gamer', 'Mouse com LED RGB', 150.00, 50, 'Logitech', 'G203', 6, 0),
('Smartphone Samsung', 'Celular Android', 2500.00, 15, 'Samsung', 'Galaxy S', 12, 1);