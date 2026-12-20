-- MySQL dump 10.13  Distrib 8.4.13, for Linux (x86_64)
--
-- Host: localhost    Database: hibrido
-- ------------------------------------------------------
-- Server version	8.4.13

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `cadastro_base`
--

DROP TABLE IF EXISTS `cadastro_base`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `cadastro_base` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `nome` varchar(150) NOT NULL,
  `documento` varchar(20) NOT NULL,
  `tipo_pessoa` char(1) NOT NULL DEFAULT 'J',
  `inscricao_estadual` varchar(15) DEFAULT NULL,
  `email` varchar(100) DEFAULT NULL,
  `telefone` varchar(20) DEFAULT NULL,
  `cep` varchar(15) NOT NULL,
  `logradouro` varchar(150) NOT NULL,
  `numero` varchar(20) NOT NULL,
  `complemento` varchar(100) DEFAULT NULL,
  `bairro` varchar(80) NOT NULL,
  `cidade` varchar(100) NOT NULL,
  `uf` varchar(2) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `documento` (`documento`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `cadastro_base`
--

LOCK TABLES `cadastro_base` WRITE;
/*!40000 ALTER TABLE `cadastro_base` DISABLE KEYS */;
INSERT INTO `cadastro_base` VALUES (1,'Universidad de Chile','609100001','E',NULL,'','','8330015','Av. Diagonal Paraguay','265','','Región Metropolitana','Santiago','EX'),(2,'Università degli Studi di Padova','80006480281','E',NULL,'urp@unipd.it','39049827511','35122','Via VIII Febbraio','2','','Via VIII Febbraio','Padova','EX'),(3,'Portugues','42717647791','F',NULL,'','','82820080','Rua Sebastião Alves Ferreira','2308','','Bairro Alto','Curitiba','PR'),(5,'jose gouvea de paula','32931492949','F',NULL,'','','82820080','Rua Sebastião Alves Ferreira','2308','','Bairro Alto','Curitiba','PR'),(7,'jose gouvea de paula','329.314.929-49','E',NULL,'','41 998959399','82820-080','Rua Sebastião Alves Ferreira','2308','','Bairro Alto','Curitiba','EX'),(9,'Brasil','07872082993','F',NULL,'','','82820080','Rua Sebastião Alves Ferreira','2308','','Bairro Alto','Curitiba','PR'),(10,'Indústria, Máquinas e Serviços Ltda.','33372251000156','J',NULL,'','','20031170','Avenida República do Chile','330','','Centro','Rio de Janeiro','RJ');
/*!40000 ALTER TABLE `cadastro_base` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `carrinho`
--

DROP TABLE IF EXISTS `carrinho`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `carrinho` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `numero_pedido` varchar(20) NOT NULL,
  `cliente_id` bigint NOT NULL,
  `produto_id` bigint NOT NULL,
  `quantidade` decimal(10,3) NOT NULL,
  `preco_praticado` decimal(10,2) NOT NULL,
  `status` int NOT NULL DEFAULT '0',
  `data_criacao` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `numero_nota_fiscal` int DEFAULT NULL,
  `serie` varchar(10) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `fk_carrinho_cliente` (`cliente_id`),
  KEY `fk_carrinho_produto` (`produto_id`),
  CONSTRAINT `fk_carrinho_cliente` FOREIGN KEY (`cliente_id`) REFERENCES `cliente` (`id`),
  CONSTRAINT `fk_carrinho_produto` FOREIGN KEY (`produto_id`) REFERENCES `produto` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `carrinho`
--

LOCK TABLES `carrinho` WRITE;
/*!40000 ALTER TABLE `carrinho` DISABLE KEYS */;
INSERT INTO `carrinho` VALUES (1,'PED-1797636347506',3,1,1.000,108.00,1,'2026-12-18 23:26:17',1,'UN');
/*!40000 ALTER TABLE `carrinho` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `carrinho_impostos`
--

DROP TABLE IF EXISTS `carrinho_impostos`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `carrinho_impostos` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `carrinho_id` bigint NOT NULL,
  `transportadora_id` bigint DEFAULT NULL,
  `base_calculo_icms` decimal(12,2) DEFAULT NULL,
  `valor_icms` decimal(12,2) DEFAULT NULL,
  `base_calculo_icms_st` decimal(12,2) DEFAULT NULL,
  `valor_icms_st` decimal(12,2) DEFAULT NULL,
  `valor_total_produtos` decimal(12,2) DEFAULT NULL,
  `valor_frete` decimal(12,2) DEFAULT NULL,
  `valor_seguro` decimal(12,2) DEFAULT NULL,
  `valor_desconto` decimal(12,2) DEFAULT NULL,
  `outras_despesas_acessorias` decimal(12,2) DEFAULT NULL,
  `valor_ipi` decimal(12,2) DEFAULT NULL,
  `valor_total_pedido` decimal(12,2) DEFAULT NULL,
  `valor_total_nota` decimal(12,2) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `carrinho_id` (`carrinho_id`),
  KEY `fk_carrinho_impostos_transportadora` (`transportadora_id`),
  CONSTRAINT `fk_carrinho_impostos_carrinho` FOREIGN KEY (`carrinho_id`) REFERENCES `carrinho` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_carrinho_impostos_transportadora` FOREIGN KEY (`transportadora_id`) REFERENCES `cliente` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `carrinho_impostos`
--

LOCK TABLES `carrinho_impostos` WRITE;
/*!40000 ALTER TABLE `carrinho_impostos` DISABLE KEYS */;
INSERT INTO `carrinho_impostos` VALUES (1,1,NULL,108.00,20.52,0.00,0.00,108.00,0.00,0.00,0.00,0.00,0.00,NULL,108.00);
/*!40000 ALTER TABLE `carrinho_impostos` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `carrinho_movimento`
--

DROP TABLE IF EXISTS `carrinho_movimento`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `carrinho_movimento` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `carrinho_id` bigint NOT NULL,
  `status` int NOT NULL,
  `tipo_movimento` varchar(20) NOT NULL,
  `data_movimento` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `fk_carrinho_movimento_carrinho` (`carrinho_id`),
  CONSTRAINT `fk_carrinho_movimento_carrinho` FOREIGN KEY (`carrinho_id`) REFERENCES `carrinho` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `carrinho_movimento`
--

LOCK TABLES `carrinho_movimento` WRITE;
/*!40000 ALTER TABLE `carrinho_movimento` DISABLE KEYS */;
INSERT INTO `carrinho_movimento` VALUES (1,1,1,'FATURAMENTO','2026-12-18 20:26:17');
/*!40000 ALTER TABLE `carrinho_movimento` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `categoria_produto`
--

DROP TABLE IF EXISTS `categoria_produto`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `categoria_produto` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `nome` varchar(100) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `nome` (`nome`)
) ENGINE=InnoDB AUTO_INCREMENT=22 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `categoria_produto`
--

LOCK TABLES `categoria_produto` WRITE;
/*!40000 ALTER TABLE `categoria_produto` DISABLE KEYS */;
INSERT INTO `categoria_produto` VALUES (13,'CAFÉ'),(12,'CERÂMICA'),(9,'ELÉTRICOS'),(1,'FARMÁCIA'),(8,'FERRAMENTAS'),(20,'FUSCA'),(21,'FUSCA ANO 60'),(4,'JURÍDICO'),(10,'MARCENARIA'),(19,'NOVO FUSCA'),(3,'ODONTOLOGIA'),(2,'PERFUME'),(11,'PINTURA/TINTAS'),(5,'PSICÓLOGO'),(7,'RESTAURANTE'),(14,'VEÍCULO'),(6,'VETERINÁRIOS');
/*!40000 ALTER TABLE `categoria_produto` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `cliente`
--

DROP TABLE IF EXISTS `cliente`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `cliente` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `cadastro_base_id` bigint NOT NULL,
  PRIMARY KEY (`id`),
  KEY `fk_cliente_cadastro_base` (`cadastro_base_id`),
  CONSTRAINT `fk_cliente_cadastro_base` FOREIGN KEY (`cadastro_base_id`) REFERENCES `cadastro_base` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `cliente`
--

LOCK TABLES `cliente` WRITE;
/*!40000 ALTER TABLE `cliente` DISABLE KEYS */;
INSERT INTO `cliente` VALUES (3,9),(4,10);
/*!40000 ALTER TABLE `cliente` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `contas_pagar`
--

DROP TABLE IF EXISTS `contas_pagar`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `contas_pagar` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `numero_entrada` varchar(20) NOT NULL,
  `fornecedor_id` bigint NOT NULL,
  `numero_nota_fiscal` int NOT NULL,
  `serie` varchar(10) NOT NULL,
  `numero_parcela` int NOT NULL DEFAULT '1',
  `total_parcelas` int NOT NULL DEFAULT '1',
  `valor_parcela` decimal(15,2) NOT NULL,
  `valor_pago` decimal(15,2) NOT NULL DEFAULT '0.00',
  `inpc_anual_aplicado` decimal(5,2) NOT NULL DEFAULT '0.00',
  `data_vencimento` date NOT NULL,
  `data_pagamento` timestamp NULL DEFAULT NULL,
  `data_lancamento` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `forma_pagamento` varchar(30) NOT NULL,
  `status` int NOT NULL DEFAULT '1',
  `data_cancelamento` timestamp NULL DEFAULT NULL,
  `motivo_cancelamento` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_contas_pagar_titulo` (`numero_nota_fiscal`,`serie`,`fornecedor_id`,`numero_parcela`),
  KEY `fk_contas_pagar_fornecedor` (`fornecedor_id`),
  CONSTRAINT `fk_contas_pagar_fornecedor` FOREIGN KEY (`fornecedor_id`) REFERENCES `fornecedor` (`id`),
  CONSTRAINT `chk_cp_numero_parcela` CHECK ((`numero_parcela` >= 1)),
  CONSTRAINT `chk_cp_total_parcelas` CHECK ((`total_parcelas` >= 1)),
  CONSTRAINT `chk_cp_valor_pago` CHECK ((`valor_pago` >= 0)),
  CONSTRAINT `chk_cp_valor_parcela` CHECK ((`valor_parcela` >= 0))
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `contas_pagar`
--

LOCK TABLES `contas_pagar` WRITE;
/*!40000 ALTER TABLE `contas_pagar` DISABLE KEYS */;
INSERT INTO `contas_pagar` VALUES (1,'1',5,32432,'UN ',1,3,318.15,0.00,5.64,'2026-12-18',NULL,'2026-12-18 23:25:42','CREDITO',1,NULL,NULL),(2,'1',5,32432,'UN ',2,3,318.15,0.00,5.64,'2027-01-17',NULL,'2026-12-18 23:25:42','CREDITO',1,NULL,NULL),(3,'1',5,32432,'UN ',3,3,318.15,0.00,5.64,'2027-02-16',NULL,'2026-12-18 23:25:42','CREDITO',1,NULL,NULL),(4,'2',1,3343,'un',1,3,140658.00,0.00,5.64,'2026-12-19',NULL,'2026-12-19 03:01:01','CREDITO',1,NULL,NULL),(5,'2',1,3343,'un',2,3,140658.00,0.00,5.64,'2027-01-18',NULL,'2026-12-19 03:01:01','CREDITO',1,NULL,NULL),(6,'2',1,3343,'un',3,3,140658.00,0.00,5.64,'2027-02-17',NULL,'2026-12-19 03:01:01','CREDITO',1,NULL,NULL),(7,'3',2,32432,'un',1,4,26373.37,0.00,5.64,'2026-12-19',NULL,'2026-12-19 11:35:55','CREDITO',1,NULL,NULL),(8,'3',2,32432,'un',2,4,26373.37,0.00,5.64,'2027-01-18',NULL,'2026-12-19 11:35:55','CREDITO',1,NULL,NULL),(9,'3',2,32432,'un',3,4,26373.37,0.00,5.64,'2027-02-17',NULL,'2026-12-19 11:35:55','CREDITO',1,NULL,NULL),(10,'3',2,32432,'un',4,4,26373.37,0.00,5.64,'2027-03-19',NULL,'2026-12-19 11:35:55','CREDITO',1,NULL,NULL);
/*!40000 ALTER TABLE `contas_pagar` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `contas_receber`
--

DROP TABLE IF EXISTS `contas_receber`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `contas_receber` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `numero_pedido` varchar(20) NOT NULL,
  `cliente_id` bigint NOT NULL,
  `numero_nota_fiscal` int NOT NULL,
  `serie` varchar(10) NOT NULL,
  `numero_parcela` int NOT NULL DEFAULT '1',
  `total_parcelas` int NOT NULL DEFAULT '1',
  `valor_parcela` decimal(15,2) NOT NULL,
  `valor_pago` decimal(15,2) NOT NULL DEFAULT '0.00',
  `inpc_anual_aplicado` decimal(5,2) NOT NULL DEFAULT '0.00',
  `data_vencimento` date NOT NULL,
  `data_pagamento` timestamp NULL DEFAULT NULL,
  `data_lancamento` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `forma_pagamento` varchar(30) NOT NULL,
  `cartao_bandeira` varchar(20) DEFAULT NULL,
  `cartao_final` varchar(4) DEFAULT NULL,
  `cartao_autorizacao` varchar(50) DEFAULT NULL,
  `cartao_nsu` varchar(50) DEFAULT NULL,
  `chave_pix` varchar(100) DEFAULT NULL,
  `status` int NOT NULL DEFAULT '1',
  `data_devolucao` timestamp NULL DEFAULT NULL,
  `motivo_devolucao` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_contas_receber_titulo` (`numero_nota_fiscal`,`serie`,`cliente_id`,`numero_parcela`),
  KEY `fk_contas_receber_cliente` (`cliente_id`),
  CONSTRAINT `fk_contas_receber_cliente` FOREIGN KEY (`cliente_id`) REFERENCES `cliente` (`id`),
  CONSTRAINT `chk_cr_numero_parcela` CHECK ((`numero_parcela` >= 1)),
  CONSTRAINT `chk_cr_total_parcelas` CHECK ((`total_parcelas` >= 1)),
  CONSTRAINT `chk_cr_valor_pago` CHECK ((`valor_pago` >= 0)),
  CONSTRAINT `chk_cr_valor_parcela` CHECK ((`valor_parcela` >= 0))
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `contas_receber`
--

LOCK TABLES `contas_receber` WRITE;
/*!40000 ALTER TABLE `contas_receber` DISABLE KEYS */;
INSERT INTO `contas_receber` VALUES (1,'PED-1797636347506',3,1,'UN',1,3,36.17,0.00,5.64,'2026-12-18',NULL,'2026-12-18 23:26:17','CREDITO','VISA',NULL,NULL,NULL,NULL,1,NULL,NULL),(2,'PED-1797636347506',3,1,'UN',2,3,36.17,0.00,5.64,'2027-01-17',NULL,'2026-12-18 23:26:17','CREDITO','VISA',NULL,NULL,NULL,NULL,1,NULL,NULL),(3,'PED-1797636347506',3,1,'UN',3,3,36.17,0.00,5.64,'2027-02-16',NULL,'2026-12-18 23:26:17','CREDITO','VISA',NULL,NULL,NULL,NULL,1,NULL,NULL);
/*!40000 ALTER TABLE `contas_receber` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `entrada`
--

DROP TABLE IF EXISTS `entrada`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `entrada` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `numero_nota` varchar(20) NOT NULL,
  `serie` varchar(5) DEFAULT NULL,
  `chave_acesso` varchar(44) NOT NULL,
  `data_recebimento` date NOT NULL,
  `fornecedor_id` bigint NOT NULL,
  `status` int NOT NULL DEFAULT '1',
  PRIMARY KEY (`id`),
  KEY `fk_entrada_fornecedor` (`fornecedor_id`),
  CONSTRAINT `fk_entrada_fornecedor` FOREIGN KEY (`fornecedor_id`) REFERENCES `fornecedor` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `entrada`
--

LOCK TABLES `entrada` WRITE;
/*!40000 ALTER TABLE `entrada` DISABLE KEYS */;
INSERT INTO `entrada` VALUES (1,'32432','UN','4324324','2026-12-18',5,1),(2,'3343','un','3245','2026-12-19',1,1),(3,'32432','un','243243','2026-12-19',2,1);
/*!40000 ALTER TABLE `entrada` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `entrada_impostos`
--

DROP TABLE IF EXISTS `entrada_impostos`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `entrada_impostos` (
  `id` int NOT NULL AUTO_INCREMENT,
  `entrada_id` bigint NOT NULL,
  `transportadora_id` bigint DEFAULT NULL,
  `tipo_frete` varchar(20) DEFAULT NULL,
  `base_calculo_icms` decimal(8,2) DEFAULT NULL,
  `valor_icms` decimal(8,2) DEFAULT NULL,
  `base_calculo_icms_st` decimal(8,2) DEFAULT NULL,
  `valor_icms_st` decimal(8,2) DEFAULT NULL,
  `valor_total_produtos` decimal(8,2) DEFAULT NULL,
  `valor_frete` decimal(8,2) DEFAULT NULL,
  `valor_seguro` decimal(8,2) DEFAULT NULL,
  `valor_desconto` decimal(8,2) DEFAULT NULL,
  `outras_despesas_acessorias` decimal(8,2) DEFAULT NULL,
  `valor_ipi` decimal(8,2) DEFAULT NULL,
  `valor_total_nota` decimal(8,2) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `entrada_id` (`entrada_id`),
  KEY `fk_entrada_impostos_transportadora` (`transportadora_id`),
  CONSTRAINT `fk_entrada_impostos_entrada` FOREIGN KEY (`entrada_id`) REFERENCES `entrada` (`id`),
  CONSTRAINT `fk_entrada_impostos_transportadora` FOREIGN KEY (`transportadora_id`) REFERENCES `fornecedor` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `entrada_impostos`
--

LOCK TABLES `entrada_impostos` WRITE;
/*!40000 ALTER TABLE `entrada_impostos` DISABLE KEYS */;
INSERT INTO `entrada_impostos` VALUES (1,1,NULL,NULL,0.00,0.00,0.00,0.00,950.00,0.00,0.00,0.00,0.00,0.00,950.00),(2,2,NULL,NULL,0.00,0.00,0.00,0.00,420000.00,0.00,0.00,0.00,0.00,0.00,420000.00),(3,3,NULL,NULL,0.00,0.00,0.00,0.00,105000.00,0.00,0.00,0.00,0.00,0.00,105000.00);
/*!40000 ALTER TABLE `entrada_impostos` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `entrada_movimento`
--

DROP TABLE IF EXISTS `entrada_movimento`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `entrada_movimento` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `entrada_id` bigint NOT NULL,
  `status` int NOT NULL,
  `tipo_movimento` varchar(20) NOT NULL,
  `data_movimento` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `fk_entrada_movimento_entrada` (`entrada_id`),
  CONSTRAINT `fk_entrada_movimento_entrada` FOREIGN KEY (`entrada_id`) REFERENCES `entrada` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `entrada_movimento`
--

LOCK TABLES `entrada_movimento` WRITE;
/*!40000 ALTER TABLE `entrada_movimento` DISABLE KEYS */;
INSERT INTO `entrada_movimento` VALUES (1,1,1,'ENTRADA','2026-12-18 20:25:41'),(2,2,1,'ENTRADA','2026-12-19 00:01:01'),(3,3,1,'ENTRADA','2026-12-19 08:35:55');
/*!40000 ALTER TABLE `entrada_movimento` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `entrada_produtos`
--

DROP TABLE IF EXISTS `entrada_produtos`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `entrada_produtos` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `entrada_id` bigint NOT NULL,
  `produto_id` bigint NOT NULL,
  `quantidade` int NOT NULL,
  `preco_custo` decimal(8,2) NOT NULL,
  `preco_venda` decimal(8,2) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `fk_entrada_produtos_entrada` (`entrada_id`),
  KEY `fk_entrada_produtos_produto` (`produto_id`),
  CONSTRAINT `fk_entrada_produtos_entrada` FOREIGN KEY (`entrada_id`) REFERENCES `entrada` (`id`),
  CONSTRAINT `fk_entrada_produtos_produto` FOREIGN KEY (`produto_id`) REFERENCES `produto` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `entrada_produtos`
--

LOCK TABLES `entrada_produtos` WRITE;
/*!40000 ALTER TABLE `entrada_produtos` DISABLE KEYS */;
INSERT INTO `entrada_produtos` VALUES (1,1,1,10,95.00,108.00),(2,2,4,12,35000.00,45000.00),(3,3,8,3,35000.00,38000.00);
/*!40000 ALTER TABLE `entrada_produtos` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `flyway_schema_history`
--

DROP TABLE IF EXISTS `flyway_schema_history`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `flyway_schema_history` (
  `installed_rank` int NOT NULL,
  `version` varchar(50) DEFAULT NULL,
  `description` varchar(200) NOT NULL,
  `type` varchar(20) NOT NULL,
  `script` varchar(1000) NOT NULL,
  `checksum` int DEFAULT NULL,
  `installed_by` varchar(100) NOT NULL,
  `installed_on` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `execution_time` int NOT NULL,
  `success` tinyint(1) NOT NULL,
  PRIMARY KEY (`installed_rank`),
  KEY `flyway_schema_history_s_idx` (`success`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `flyway_schema_history`
--

LOCK TABLES `flyway_schema_history` WRITE;
/*!40000 ALTER TABLE `flyway_schema_history` DISABLE KEYS */;
INSERT INTO `flyway_schema_history` VALUES (1,'01','create usuario','SQL','V01__create_usuario.sql',65316158,'root','2026-12-16 18:05:08',167,1),(2,'02','insert  usuario','SQL','V02__insert__usuario.sql',-1586320344,'root','2026-12-16 18:05:08',10,1),(3,'07','create cadastro base','SQL','V07__create_cadastro_base.sql',-854210872,'root','2026-12-16 18:05:08',206,1),(4,'08','create origemsistema','SQL','V08__create_origemsistema.sql',-633815836,'root','2026-12-16 18:05:08',184,1),(5,'09','create fornecedor','SQL','V09__create_fornecedor.sql',1633501296,'root','2026-12-16 18:05:09',209,1),(6,'10','create cliente','SQL','V10__create_cliente.sql',797441823,'root','2026-12-16 18:05:09',182,1),(7,'11','create categoria produto','SQL','V11__create_categoria_produto.sql',-1525233000,'root','2026-12-16 18:05:09',178,1),(8,'12','create produto','SQL','V12__create_produto.sql',377226593,'root','2026-12-16 18:05:09',246,1),(9,'13','create produto farmacia','SQL','V13__create_produto_farmacia.sql',2001711653,'root','2026-12-16 18:05:10',165,1),(10,'14','insert produto farmacia','SQL','V14__insert_produto_farmacia.sql',824682302,'root','2026-12-16 18:05:10',8,1),(11,'20','create carrinho','SQL','V20__create_carrinho.sql',-385043037,'root','2026-12-16 18:05:10',235,1),(12,'21','create carrinho impostos','SQL','V21__create_carrinho_impostos.sql',868343793,'root','2026-12-16 18:05:10',499,1),(13,'22','create carrinho movimento','SQL','V22__create_carrinho_movimento.sql',-1908696063,'root','2026-12-16 18:05:11',195,1),(14,'30','create entrada','SQL','V30__create_entrada.sql',-249195197,'root','2026-12-16 18:05:11',165,1),(15,'31','create entrada impostos','SQL','V31__create_entrada_impostos.sql',-1235372982,'root','2026-12-16 18:05:11',206,1),(16,'32','create entrada produtos','SQL','V32__create_entrada_produtos.sql',-397755602,'root','2026-12-16 18:05:11',213,1),(17,'33','create entrada movimento','SQL','V33__create_entrada_movimento.sql',636051583,'root','2026-12-16 18:05:12',176,1),(18,'40','create contas receber','SQL','V40__create_contas_receber.sql',1596770894,'root','2026-12-16 18:05:12',211,1),(19,'41','create index cr status','SQL','V41__create_index_cr_status.sql',0,'root','2026-12-16 18:05:12',1,1),(20,'42','create contas pagar','SQL','V42__create_contas_pagar.sql',1235475003,'root','2026-12-16 18:05:12',250,1),(21,'43','create index cp status','SQL','V43__create_index_cp_status.sql',0,'root','2026-12-16 18:05:12',1,1),(22,'50','create imagem introducao','SQL','V50__create_imagem_introducao.sql',-776488108,'root','2026-12-16 18:05:12',136,1),(23,'51','create log sistema','SQL','V51__create_log_sistema.sql',-506081143,'root','2026-12-16 18:05:13',137,1),(24,'52','insert categorias fixas','SQL','V52__insert_categorias_fixas.sql',-1440669362,'root','2026-12-16 18:05:13',3,1),(25,'53','insert agricultura familiar','SQL','V53__insert_agricultura_familiar.sql',0,'root','2026-12-16 18:05:13',1,1),(26,'54','create imagem produto','SQL','V54__create_imagem_produto.sql',-1767242134,'root','2026-12-16 18:05:13',190,1),(27,'55','create contas receber lixeira','SQL','V55__create_contas_receber_lixeira.sql',560980608,'root','2026-12-16 18:05:14',668,1);
/*!40000 ALTER TABLE `flyway_schema_history` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `fornecedor`
--

DROP TABLE IF EXISTS `fornecedor`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `fornecedor` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `cadastro_base_id` bigint NOT NULL,
  PRIMARY KEY (`id`),
  KEY `fk_fornecedor_cadastro_base` (`cadastro_base_id`),
  CONSTRAINT `fk_fornecedor_cadastro_base` FOREIGN KEY (`cadastro_base_id`) REFERENCES `cadastro_base` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `fornecedor`
--

LOCK TABLES `fornecedor` WRITE;
/*!40000 ALTER TABLE `fornecedor` DISABLE KEYS */;
INSERT INTO `fornecedor` VALUES (1,1),(2,2),(5,3);
/*!40000 ALTER TABLE `fornecedor` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `imagem_introducao`
--

DROP TABLE IF EXISTS `imagem_introducao`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `imagem_introducao` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `titulo` varchar(150) DEFAULT NULL,
  `nome_arquivo` varchar(255) NOT NULL,
  `caminho` varchar(500) NOT NULL,
  `data_cadastro` datetime NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `imagem_introducao`
--

LOCK TABLES `imagem_introducao` WRITE;
/*!40000 ALTER TABLE `imagem_introducao` DISABLE KEYS */;
INSERT INTO `imagem_introducao` VALUES (1,'recreio10.jpg','aa6ed9fd-49d9-4ea8-a2cf-8a84bf7f9480.jpg','/imagem_introducao/aa6ed9fd-49d9-4ea8-a2cf-8a84bf7f9480.jpg','2026-12-18 20:42:41');
/*!40000 ALTER TABLE `imagem_introducao` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `imagem_produto`
--

DROP TABLE IF EXISTS `imagem_produto`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `imagem_produto` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `produto_id` bigint NOT NULL,
  `nome_arquivo` varchar(255) NOT NULL,
  `caminho_url` varchar(500) NOT NULL,
  `data_cadastro` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `produto_id` (`produto_id`),
  CONSTRAINT `fk_imagem_produto` FOREIGN KEY (`produto_id`) REFERENCES `produto` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `imagem_produto`
--

LOCK TABLES `imagem_produto` WRITE;
/*!40000 ALTER TABLE `imagem_produto` DISABLE KEYS */;
INSERT INTO `imagem_produto` VALUES (1,1,'prod_1_f32b33a2.png','/imagem_produto/prod_1_f32b33a2.png','2026-12-18 20:44:20'),(2,2,'prod_2_261ab2cb.jpeg','/imagem_produto/prod_2_261ab2cb.jpeg','2026-12-18 21:55:56');
/*!40000 ALTER TABLE `imagem_produto` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `lixeira_geral`
--

DROP TABLE IF EXISTS `lixeira_geral`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `lixeira_geral` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `modulo` varchar(50) NOT NULL,
  `id_original` bigint NOT NULL,
  `titulo_resumo` varchar(255) NOT NULL,
  `subtitulo_resumo` varchar(255) DEFAULT NULL,
  `valor_total` decimal(15,2) DEFAULT NULL,
  `dados_json` longtext NOT NULL,
  `data_exclusao` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `lixeira_geral`
--

LOCK TABLES `lixeira_geral` WRITE;
/*!40000 ALTER TABLE `lixeira_geral` DISABLE KEYS */;
/*!40000 ALTER TABLE `lixeira_geral` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `log_sistema`
--

DROP TABLE IF EXISTS `log_sistema`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `log_sistema` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `data_hora` datetime NOT NULL,
  `usuario` varchar(100) DEFAULT NULL,
  `acao` varchar(100) NOT NULL,
  `detalhe` varchar(255) DEFAULT NULL,
  `sucesso` tinyint(1) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `log_sistema`
--

LOCK TABLES `log_sistema` WRITE;
/*!40000 ALTER TABLE `log_sistema` DISABLE KEYS */;
INSERT INTO `log_sistema` VALUES (1,'2026-12-18 20:25:41','jose','ENTRADA','Entrada registrada - NF 32432',1),(2,'2026-12-18 20:26:17','jose','FATURAMENTO','Venda faturada - Pedido PED-1797636347506',1),(3,'2026-12-19 00:01:01','jose','ENTRADA','Entrada registrada - NF 3343',1),(4,'2026-12-19 08:35:55','jose','ENTRADA','Entrada registrada - NF 32432',1);
/*!40000 ALTER TABLE `log_sistema` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `origemsistema`
--

DROP TABLE IF EXISTS `origemsistema`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `origemsistema` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `nome` varchar(150) NOT NULL,
  `cnpj` varchar(20) DEFAULT NULL,
  `inscricao_estadual` varchar(15) DEFAULT NULL,
  `email` varchar(100) DEFAULT NULL,
  `telefone` varchar(20) DEFAULT NULL,
  `cep` varchar(15) DEFAULT NULL,
  `logradouro` varchar(150) NOT NULL,
  `numero` varchar(20) NOT NULL,
  `complemento` varchar(100) DEFAULT NULL,
  `bairro` varchar(80) NOT NULL,
  `cidade` varchar(100) NOT NULL,
  `uf` varchar(2) NOT NULL,
  `pais` varchar(60) NOT NULL DEFAULT 'BRASIL',
  `codigo_moeda` varchar(10) NOT NULL DEFAULT 'BRL',
  `locale_moeda` varchar(10) NOT NULL DEFAULT 'pt-BR',
  `notafiscal` varchar(20) NOT NULL,
  `serie` varchar(10) NOT NULL DEFAULT '1',
  `unidade_ativa` tinyint(1) NOT NULL DEFAULT '1',
  `origem_sistema` tinyint(1) NOT NULL DEFAULT '0',
  PRIMARY KEY (`id`),
  UNIQUE KEY `cnpj` (`cnpj`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `origemsistema`
--

LOCK TABLES `origemsistema` WRITE;
/*!40000 ALTER TABLE `origemsistema` DISABLE KEYS */;
INSERT INTO `origemsistema` VALUES (1,'Google LLC - english','770493581','','google-legal-support@google.com','+1 650 253 0000','94043',' Amphitheatre Parkway','1600','','North Bayshore','Mountain View','EX','EUA','USD','en-US','0000','UN',1,0),(2,'Portugues','42717647791','','','41998959399','82820080','Rua Sebastião Alves Ferreira','2308','','Bairro Alto','Curitiba','PR','BRASIL','BRL','pt-BR','1','UN',1,0),(3,'Universidad de Chile - Espanhol','609100001','','','','8330015',' Av. Diagonal Paraguay','265',' Región Metropolitana, ',' Región Metropolitana, ','Santiago','EX','CHILE','CLP','es-CL','000','UN',1,0),(4,'Università degli Studi di Padova - iTALIANO','80006480281','','','+39 049 827 3131','35122','Via Venezia, 16, 35131 Padova PD','35131','','Padova PD,','PADOVA','EX','ITALIA','EUR','it-IT','0000','UN',1,1);
/*!40000 ALTER TABLE `origemsistema` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `produto`
--

DROP TABLE IF EXISTS `produto`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `produto` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `nome` varchar(150) NOT NULL,
  `codigo_barras` varchar(50) DEFAULT NULL,
  `fornecedor_id` bigint NOT NULL,
  `categoria_id` bigint NOT NULL,
  `a_granel` tinyint(1) NOT NULL DEFAULT '0',
  `preco_custo` decimal(10,2) DEFAULT NULL,
  `preco_venda` decimal(10,2) DEFAULT NULL,
  `data_validade` date DEFAULT NULL,
  `qte_entrada` int NOT NULL DEFAULT '0',
  `estoque_atual` int NOT NULL DEFAULT '0',
  PRIMARY KEY (`id`),
  UNIQUE KEY `codigo_barras` (`codigo_barras`),
  KEY `fk_produto_fornecedor` (`fornecedor_id`),
  KEY `fk_categoria_produto` (`categoria_id`),
  CONSTRAINT `fk_categoria_produto` FOREIGN KEY (`categoria_id`) REFERENCES `categoria_produto` (`id`),
  CONSTRAINT `fk_produto_fornecedor` FOREIGN KEY (`fornecedor_id`) REFERENCES `fornecedor` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `produto`
--

LOCK TABLES `produto` WRITE;
/*!40000 ALTER TABLE `produto` DISABLE KEYS */;
INSERT INTO `produto` VALUES (1,'CaFé em Groas','32432432',5,13,0,95.00,108.00,'2026-12-18',10,9),(2,'Tv 21 ','223',2,9,0,12.56,13.40,'2026-12-18',0,0),(3,'54545','43243',1,13,0,12.45,15.00,'2026-12-18',10,10),(4,'fusca ano 60','21323',1,10,0,35000.00,45000.00,'2026-12-18',12,12),(5,'Novo Fusca','2133',5,19,0,12.34,13.56,NULL,10,10),(6,'fusquinha','34324324',1,20,0,10.45,15.00,'2026-12-17',10,10),(7,'fusca 60','3232535',1,20,0,1234.56,1334.71,NULL,10,10),(8,'Fusca ano 60','3243243',2,21,0,35000.00,38000.00,'2026-12-19',3,3);
/*!40000 ALTER TABLE `produto` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `produto_farmacia`
--

DROP TABLE IF EXISTS `produto_farmacia`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `produto_farmacia` (
  `produto_id` bigint NOT NULL,
  `registro_ms` varchar(20) NOT NULL,
  `principio_ativo` varchar(150) NOT NULL,
  `tipo_tarja` enum('MIP','VERMELHA','RETENCAO','PRETA') NOT NULL,
  `lote` varchar(50) NOT NULL,
  `pmc` decimal(10,2) DEFAULT NULL,
  PRIMARY KEY (`produto_id`),
  CONSTRAINT `fk_farmacia_produto` FOREIGN KEY (`produto_id`) REFERENCES `produto` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `produto_farmacia`
--

LOCK TABLES `produto_farmacia` WRITE;
/*!40000 ALTER TABLE `produto_farmacia` DISABLE KEYS */;
/*!40000 ALTER TABLE `produto_farmacia` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `usuario`
--

DROP TABLE IF EXISTS `usuario`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `usuario` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `login` varchar(50) NOT NULL,
  `senha` varchar(100) NOT NULL,
  `perfil` varchar(20) NOT NULL,
  `tipo` int NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `usuario`
--

LOCK TABLES `usuario` WRITE;
/*!40000 ALTER TABLE `usuario` DISABLE KEYS */;
INSERT INTO `usuario` VALUES (1,'jose','$2a$10$R5eYlXDMNTmio8SElW/E2.zH53Tbnh/E2O5M2yMtey5cWBmXLmJPi','adm',0);
/*!40000 ALTER TABLE `usuario` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping routines for database 'hibrido'
--
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-12-19  9:47:20
