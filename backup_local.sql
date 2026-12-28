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
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `cadastro_base`
--

LOCK TABLES `cadastro_base` WRITE;
/*!40000 ALTER TABLE `cadastro_base` DISABLE KEYS */;
INSERT INTO `cadastro_base` VALUES (1,'Lorenzetti S.A. Indústrias Brasileiras Eletrometalúrgicas','61413282000143','J',NULL,'','','03107901','Avenida Presidente Wilson','1230','','Mooca','São Paulo','SP'),(2,'Euclides Madalena','42717647791','F',NULL,'','','82820080','Rua Sebastião Alves Ferreira','2308','','Bairro Alto','Curitiba','PR'),(3,'Sanofi Medley Farmacêutica Ltda.','10588595001092','J',NULL,'','','08613010','Rua Conde Domingos Papaiz','413,','','Jardim Natal','Suzano','SP'),(7,'EMS S/A','57507378000365','J',NULL,'','','13186901','Rodovia Jornalista Francisco Aguirre Proença','Km 08','Blocos I, II e V','Chácaras Assay','Hortolândia','SP'),(8,'Viveiro De Mudas Vigor','32997184000100','J',NULL,'','','81940212','Rua Bôrtolo Pelanda','2651','','Umbará','Curitiba','PR'),(9,'Carlos Augusto Ferreira Vale','00776574000156','J',NULL,'','','37740000','Av Santa Isabel,','235','','centro','Bandeira do Sul','MG');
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
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `carrinho`
--

LOCK TABLES `carrinho` WRITE;
/*!40000 ALTER TABLE `carrinho` DISABLE KEYS */;
INSERT INTO `carrinho` VALUES (1,'PED-1798124680790',1,1,1.000,398.00,1,'2026-12-24 15:05:21',1,'UB '),(2,'PED-1798417825866',2,14,1.000,13.56,1,'2026-12-28 00:31:19',2,'UB '),(3,'PED-1798417825866',2,11,1.000,16.80,1,'2026-12-28 00:31:19',NULL,'1'),(4,'PED-1798418041226',1,11,1.000,16.80,1,'2026-12-28 00:35:19',3,'UB '),(5,'PED-1798418041226',1,14,1.000,13.56,1,'2026-12-28 00:35:19',NULL,'1'),(6,'PED-1798418390191',1,11,1.000,16.80,1,'2026-12-28 00:40:29',4,'UB '),(7,'PED-1798418390191',1,14,1.000,13.56,1,'2026-12-28 00:40:29',NULL,'1'),(8,'PED-1798418620300',2,12,1.000,41.90,1,'2026-12-28 00:44:33',5,'UB ');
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
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `carrinho_impostos`
--

LOCK TABLES `carrinho_impostos` WRITE;
/*!40000 ALTER TABLE `carrinho_impostos` DISABLE KEYS */;
INSERT INTO `carrinho_impostos` VALUES (1,1,NULL,398.00,75.62,0.00,0.00,398.00,0.00,0.00,0.00,0.00,0.00,NULL,398.00),(2,2,NULL,30.36,3.64,0.00,0.00,30.36,0.00,0.00,0.00,0.00,0.00,NULL,30.36),(3,4,NULL,30.36,5.77,0.00,0.00,30.36,15.95,0.00,0.00,0.00,0.00,NULL,46.31),(4,6,NULL,0.00,0.00,0.00,0.00,0.00,0.00,0.00,0.00,0.00,0.00,NULL,0.00),(5,8,NULL,41.90,5.03,0.00,0.00,41.90,0.00,0.00,0.00,0.00,0.00,NULL,41.90);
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
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `carrinho_movimento`
--

LOCK TABLES `carrinho_movimento` WRITE;
/*!40000 ALTER TABLE `carrinho_movimento` DISABLE KEYS */;
INSERT INTO `carrinho_movimento` VALUES (1,1,1,'FATURAMENTO','2026-12-24 12:05:21'),(2,2,1,'FATURAMENTO','2026-12-27 21:31:19'),(3,3,1,'FATURAMENTO','2026-12-27 21:31:19'),(4,4,1,'FATURAMENTO','2026-12-27 21:35:20'),(5,5,1,'FATURAMENTO','2026-12-27 21:35:20'),(6,6,1,'FATURAMENTO','2026-12-27 21:40:29'),(7,7,1,'FATURAMENTO','2026-12-27 21:40:29'),(8,8,1,'FATURAMENTO','2026-12-27 21:44:33');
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
) ENGINE=InnoDB AUTO_INCREMENT=13 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `categoria_produto`
--

LOCK TABLES `categoria_produto` WRITE;
/*!40000 ALTER TABLE `categoria_produto` DISABLE KEYS */;
INSERT INTO `categoria_produto` VALUES (12,'CERÂMICA'),(9,'ELÉTRICOS'),(1,'FARMÁCIA'),(8,'FERRAMENTAS'),(2,'HORTALIÇAS'),(4,'JURÍDICO'),(10,'MARCENARIA'),(3,'ODONTOLOGIA'),(11,'PINTURA/TINTAS'),(5,'PSICÓLOGO'),(7,'RESTAURANTE'),(6,'VETERINÁRIOS');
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
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `cliente`
--

LOCK TABLES `cliente` WRITE;
/*!40000 ALTER TABLE `cliente` DISABLE KEYS */;
INSERT INTO `cliente` VALUES (1,2),(2,9);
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
) ENGINE=InnoDB AUTO_INCREMENT=24 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `contas_pagar`
--

LOCK TABLES `contas_pagar` WRITE;
/*!40000 ALTER TABLE `contas_pagar` DISABLE KEYS */;
INSERT INTO `contas_pagar` VALUES (2,'1',1,5567,'UN',2,12,274.01,0.00,5.64,'2027-01-23',NULL,'2026-12-24 14:54:36','CREDITO',1,NULL,NULL),(3,'1',1,5567,'UN',3,12,274.01,0.00,5.64,'2027-02-22',NULL,'2026-12-24 14:54:36','CREDITO',1,NULL,NULL),(4,'1',1,5567,'UN',4,12,274.01,0.00,5.64,'2027-03-24',NULL,'2026-12-24 14:54:36','CREDITO',1,NULL,NULL),(5,'1',1,5567,'UN',5,12,274.01,0.00,5.64,'2027-04-23',NULL,'2026-12-24 14:54:36','CREDITO',1,NULL,NULL),(6,'1',1,5567,'UN',6,12,274.01,0.00,5.64,'2027-05-23',NULL,'2026-12-24 14:54:36','CREDITO',1,NULL,NULL),(7,'1',1,5567,'UN',7,12,274.01,0.00,5.64,'2027-06-22',NULL,'2026-12-24 14:54:36','CREDITO',1,NULL,NULL),(8,'1',1,5567,'UN',8,12,274.01,0.00,5.64,'2027-07-22',NULL,'2026-12-24 14:54:36','CREDITO',1,NULL,NULL),(9,'1',1,5567,'UN',9,12,274.01,0.00,5.64,'2027-08-21',NULL,'2026-12-24 14:54:36','CREDITO',1,NULL,NULL),(10,'1',1,5567,'UN',10,12,274.01,0.00,5.64,'2027-09-20',NULL,'2026-12-24 14:54:36','CREDITO',1,NULL,NULL),(11,'1',1,5567,'UN',11,12,274.01,0.00,5.64,'2027-10-20',NULL,'2026-12-24 14:54:36','CREDITO',1,NULL,NULL),(12,'1',1,5567,'UN',12,12,274.01,0.00,5.64,'2027-11-19',NULL,'2026-12-24 14:54:36','CREDITO',1,NULL,NULL),(13,'2',1,213,'UN',1,3,6433.66,0.00,5.64,'2026-12-25',NULL,'2026-12-25 14:17:49','CREDITO',1,NULL,NULL),(14,'2',1,213,'UN',2,3,6433.66,0.00,5.64,'2027-01-24',NULL,'2026-12-25 14:17:49','CREDITO',1,NULL,NULL),(15,'2',1,213,'UN',3,3,6433.66,0.00,5.64,'2027-02-23',NULL,'2026-12-25 14:17:49','CREDITO',1,NULL,NULL),(16,'3',1,343,'un',1,3,41.70,0.00,5.64,'2026-12-27',NULL,'2026-12-28 00:01:12','CREDITO',1,NULL,NULL),(17,'3',1,343,'un',2,3,41.70,0.00,5.64,'2027-01-26',NULL,'2026-12-28 00:01:12','CREDITO',1,NULL,NULL),(18,'3',1,343,'un',3,3,41.70,0.00,5.64,'2027-02-25',NULL,'2026-12-28 00:01:12','CREDITO',1,NULL,NULL),(19,'4',2,6565,'b1',1,4,87.36,0.00,5.64,'2026-12-27',NULL,'2026-12-28 00:05:19','CREDITO',1,NULL,NULL),(20,'4',2,6565,'b1',2,4,87.36,0.00,5.64,'2027-01-26',NULL,'2026-12-28 00:05:19','CREDITO',1,NULL,NULL),(21,'4',2,6565,'b1',3,4,87.36,0.00,5.64,'2027-02-25',NULL,'2026-12-28 00:05:19','CREDITO',1,NULL,NULL),(22,'4',2,6565,'b1',4,4,87.36,0.00,5.64,'2027-03-27',NULL,'2026-12-28 00:05:19','CREDITO',1,NULL,NULL),(23,'5',4,4545,'UN',1,1,1672.21,0.00,0.00,'2026-12-28',NULL,'2026-12-28 00:20:14','DINHEIRO',1,NULL,NULL);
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
) ENGINE=InnoDB AUTO_INCREMENT=32 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `contas_receber`
--

LOCK TABLES `contas_receber` WRITE;
/*!40000 ALTER TABLE `contas_receber` DISABLE KEYS */;
INSERT INTO `contas_receber` VALUES (3,'PED-1798124680790',1,1,'UB ',3,3,133.29,0.00,5.64,'2027-02-22',NULL,'2026-12-24 15:05:21','CREDITO','VISA',NULL,NULL,NULL,NULL,1,NULL,NULL),(4,'PED-1798417825866',2,2,'UB ',1,12,2.54,0.00,5.64,'2026-12-27',NULL,'2026-12-28 00:31:19','CREDITO','VISA',NULL,NULL,NULL,NULL,1,NULL,NULL),(5,'PED-1798417825866',2,2,'UB ',2,12,2.54,0.00,5.64,'2027-01-26',NULL,'2026-12-28 00:31:19','CREDITO','VISA',NULL,NULL,NULL,NULL,1,NULL,NULL),(6,'PED-1798417825866',2,2,'UB ',3,12,2.54,0.00,5.64,'2027-02-25',NULL,'2026-12-28 00:31:19','CREDITO','VISA',NULL,NULL,NULL,NULL,1,NULL,NULL),(7,'PED-1798417825866',2,2,'UB ',4,12,2.54,0.00,5.64,'2027-03-27',NULL,'2026-12-28 00:31:19','CREDITO','VISA',NULL,NULL,NULL,NULL,1,NULL,NULL),(8,'PED-1798417825866',2,2,'UB ',5,12,2.54,0.00,5.64,'2027-04-26',NULL,'2026-12-28 00:31:19','CREDITO','VISA',NULL,NULL,NULL,NULL,1,NULL,NULL),(9,'PED-1798417825866',2,2,'UB ',6,12,2.54,0.00,5.64,'2027-05-26',NULL,'2026-12-28 00:31:19','CREDITO','VISA',NULL,NULL,NULL,NULL,1,NULL,NULL),(10,'PED-1798417825866',2,2,'UB ',7,12,2.54,0.00,5.64,'2027-06-25',NULL,'2026-12-28 00:31:20','CREDITO','VISA',NULL,NULL,NULL,NULL,1,NULL,NULL),(11,'PED-1798417825866',2,2,'UB ',8,12,2.54,0.00,5.64,'2027-07-25',NULL,'2026-12-28 00:31:20','CREDITO','VISA',NULL,NULL,NULL,NULL,1,NULL,NULL),(12,'PED-1798417825866',2,2,'UB ',9,12,2.54,0.00,5.64,'2027-08-24',NULL,'2026-12-28 00:31:20','CREDITO','VISA',NULL,NULL,NULL,NULL,1,NULL,NULL),(13,'PED-1798417825866',2,2,'UB ',10,12,2.54,0.00,5.64,'2027-09-23',NULL,'2026-12-28 00:31:20','CREDITO','VISA',NULL,NULL,NULL,NULL,1,NULL,NULL),(14,'PED-1798417825866',2,2,'UB ',11,12,2.54,0.00,5.64,'2027-10-23',NULL,'2026-12-28 00:31:20','CREDITO','VISA',NULL,NULL,NULL,NULL,1,NULL,NULL),(15,'PED-1798417825866',2,2,'UB ',12,12,2.54,0.00,5.64,'2027-11-22',NULL,'2026-12-28 00:31:20','CREDITO','VISA',NULL,NULL,NULL,NULL,1,NULL,NULL),(16,'PED-1798418041226',1,3,'UB ',1,12,3.88,0.00,5.64,'2026-12-27',NULL,'2026-12-28 00:35:20','CREDITO','VISA',NULL,NULL,NULL,NULL,1,NULL,NULL),(17,'PED-1798418041226',1,3,'UB ',2,12,3.88,0.00,5.64,'2027-01-26',NULL,'2026-12-28 00:35:20','CREDITO','VISA',NULL,NULL,NULL,NULL,1,NULL,NULL),(18,'PED-1798418041226',1,3,'UB ',3,12,3.88,0.00,5.64,'2027-02-25',NULL,'2026-12-28 00:35:20','CREDITO','VISA',NULL,NULL,NULL,NULL,1,NULL,NULL),(19,'PED-1798418041226',1,3,'UB ',4,12,3.88,0.00,5.64,'2027-03-27',NULL,'2026-12-28 00:35:20','CREDITO','VISA',NULL,NULL,NULL,NULL,1,NULL,NULL),(20,'PED-1798418041226',1,3,'UB ',5,12,3.88,0.00,5.64,'2027-04-26',NULL,'2026-12-28 00:35:20','CREDITO','VISA',NULL,NULL,NULL,NULL,1,NULL,NULL),(21,'PED-1798418041226',1,3,'UB ',6,12,3.88,0.00,5.64,'2027-05-26',NULL,'2026-12-28 00:35:20','CREDITO','VISA',NULL,NULL,NULL,NULL,1,NULL,NULL),(22,'PED-1798418041226',1,3,'UB ',7,12,3.88,0.00,5.64,'2027-06-25',NULL,'2026-12-28 00:35:20','CREDITO','VISA',NULL,NULL,NULL,NULL,1,NULL,NULL),(23,'PED-1798418041226',1,3,'UB ',8,12,3.88,0.00,5.64,'2027-07-25',NULL,'2026-12-28 00:35:20','CREDITO','VISA',NULL,NULL,NULL,NULL,1,NULL,NULL),(24,'PED-1798418041226',1,3,'UB ',9,12,3.88,0.00,5.64,'2027-08-24',NULL,'2026-12-28 00:35:20','CREDITO','VISA',NULL,NULL,NULL,NULL,1,NULL,NULL),(25,'PED-1798418041226',1,3,'UB ',10,12,3.88,0.00,5.64,'2027-09-23',NULL,'2026-12-28 00:35:20','CREDITO','VISA',NULL,NULL,NULL,NULL,1,NULL,NULL),(26,'PED-1798418041226',1,3,'UB ',11,12,3.88,0.00,5.64,'2027-10-23',NULL,'2026-12-28 00:35:20','CREDITO','VISA',NULL,NULL,NULL,NULL,1,NULL,NULL),(27,'PED-1798418041226',1,3,'UB ',12,12,3.88,0.00,5.64,'2027-11-22',NULL,'2026-12-28 00:35:20','CREDITO','VISA',NULL,NULL,NULL,NULL,1,NULL,NULL),(28,'PED-1798418390191',1,4,'UB ',1,1,30.36,0.00,0.00,'2026-12-27',NULL,'2026-12-28 00:40:29','DINHEIRO',NULL,NULL,NULL,NULL,NULL,1,NULL,NULL),(29,'PED-1798418620300',2,5,'UB ',1,3,14.03,0.00,5.64,'2026-12-27',NULL,'2026-12-28 00:44:33','CREDITO','VISA',NULL,NULL,NULL,NULL,1,NULL,NULL),(30,'PED-1798418620300',2,5,'UB ',2,3,14.03,0.00,5.64,'2027-01-26',NULL,'2026-12-28 00:44:33','CREDITO','VISA',NULL,NULL,NULL,NULL,1,NULL,NULL),(31,'PED-1798418620300',2,5,'UB ',3,3,14.03,0.00,5.64,'2027-02-25',NULL,'2026-12-28 00:44:33','CREDITO','VISA',NULL,NULL,NULL,NULL,1,NULL,NULL);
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
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `entrada`
--

LOCK TABLES `entrada` WRITE;
/*!40000 ALTER TABLE `entrada` DISABLE KEYS */;
INSERT INTO `entrada` VALUES (1,'5567','UN','23242343','2026-12-24',1,1),(2,'213','UN','243242','2026-12-25',1,1),(3,'343','un','2432432','2026-12-28',1,1),(4,'6565','b1','32432432','2026-12-28',2,1),(5,'4545','UN','34343','2026-12-28',4,1);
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
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `entrada_impostos`
--

LOCK TABLES `entrada_impostos` WRITE;
/*!40000 ALTER TABLE `entrada_impostos` DISABLE KEYS */;
INSERT INTO `entrada_impostos` VALUES (1,1,NULL,NULL,3257.80,553.79,0.00,0.00,3257.80,14.98,0.00,0.00,0.00,0.00,3272.78),(2,2,NULL,NULL,0.00,0.00,0.00,0.00,19210.68,0.00,0.00,0.00,0.00,0.00,19210.68),(3,3,NULL,NULL,0.00,0.00,0.00,0.00,124.50,0.00,0.00,0.00,0.00,0.00,124.50),(4,4,NULL,NULL,0.00,0.00,0.00,0.00,347.80,0.00,0.00,0.00,0.00,0.00,347.80),(5,5,NULL,NULL,1641.36,279.02,0.00,0.00,1641.36,16.98,13.87,0.00,0.00,0.00,1672.21);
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
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `entrada_movimento`
--

LOCK TABLES `entrada_movimento` WRITE;
/*!40000 ALTER TABLE `entrada_movimento` DISABLE KEYS */;
INSERT INTO `entrada_movimento` VALUES (1,1,1,'ENTRADA','2026-12-24 11:54:36'),(2,2,1,'ENTRADA','2026-12-25 11:17:48'),(3,3,1,'ENTRADA','2026-12-27 21:01:12'),(4,4,1,'ENTRADA','2026-12-27 21:05:19'),(5,5,1,'ENTRADA','2026-12-27 21:20:13');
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
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `entrada_produtos`
--

LOCK TABLES `entrada_produtos` WRITE;
/*!40000 ALTER TABLE `entrada_produtos` DISABLE KEYS */;
INSERT INTO `entrada_produtos` VALUES (1,1,1,10,325.78,398.00),(2,2,2,12,1600.89,1800.71),(3,3,11,10,12.45,16.80),(4,4,12,10,34.78,41.90),(5,5,13,12,136.78,145.89);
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
INSERT INTO `flyway_schema_history` VALUES (1,'01','create usuario','SQL','V01__create_usuario.sql',65316158,'root','2026-12-24 14:40:16',151,1),(2,'02','insert  usuario','SQL','V02__insert__usuario.sql',-1586320344,'root','2026-12-24 14:40:16',5,1),(3,'07','create cadastro base','SQL','V07__create_cadastro_base.sql',-854210872,'root','2026-12-24 14:40:16',229,1),(4,'08','create origemsistema','SQL','V08__create_origemsistema.sql',-633815836,'root','2026-12-24 14:40:16',194,1),(5,'09','create fornecedor','SQL','V09__create_fornecedor.sql',1633501296,'root','2026-12-24 14:40:16',218,1),(6,'10','create cliente','SQL','V10__create_cliente.sql',797441823,'root','2026-12-24 14:40:17',171,1),(7,'11','create categoria produto','SQL','V11__create_categoria_produto.sql',-1525233000,'root','2026-12-24 14:40:17',225,1),(8,'12','create produto','SQL','V12__create_produto.sql',377226593,'root','2026-12-24 14:40:17',260,1),(9,'13','create produto farmacia','SQL','V13__create_produto_farmacia.sql',2001711653,'root','2026-12-24 14:40:18',166,1),(10,'14','insert produto farmacia','SQL','V14__insert_produto_farmacia.sql',824682302,'root','2026-12-24 14:40:18',12,1),(11,'20','create carrinho','SQL','V20__create_carrinho.sql',-385043037,'root','2026-12-24 14:40:18',287,1),(12,'21','create carrinho impostos','SQL','V21__create_carrinho_impostos.sql',868343793,'root','2026-12-24 14:40:18',258,1),(13,'22','create carrinho movimento','SQL','V22__create_carrinho_movimento.sql',-1908696063,'root','2026-12-24 14:40:19',221,1),(14,'30','create entrada','SQL','V30__create_entrada.sql',-249195197,'root','2026-12-24 14:40:19',191,1),(15,'31','create entrada impostos','SQL','V31__create_entrada_impostos.sql',-1235372982,'root','2026-12-24 14:40:19',221,1),(16,'32','create entrada produtos','SQL','V32__create_entrada_produtos.sql',-397755602,'root','2026-12-24 14:40:19',227,1),(17,'33','create entrada movimento','SQL','V33__create_entrada_movimento.sql',636051583,'root','2026-12-24 14:40:20',195,1),(18,'40','create contas receber','SQL','V40__create_contas_receber.sql',1596770894,'root','2026-12-24 14:40:20',229,1),(19,'41','create index cr status','SQL','V41__create_index_cr_status.sql',0,'root','2026-12-24 14:40:20',1,1),(20,'42','create contas pagar','SQL','V42__create_contas_pagar.sql',1235475003,'root','2026-12-24 14:40:20',213,1),(21,'43','create index cp status','SQL','V43__create_index_cp_status.sql',0,'root','2026-12-24 14:40:20',1,1),(22,'50','create imagem introducao','SQL','V50__create_imagem_introducao.sql',-776488108,'root','2026-12-24 14:40:20',162,1),(23,'51','create log sistema','SQL','V51__create_log_sistema.sql',-506081143,'root','2026-12-24 14:40:21',159,1),(24,'52','insert categorias fixas','SQL','V52__insert_categorias_fixas.sql',-1440669362,'root','2026-12-24 14:40:21',2,1),(25,'53','insert agricultura familiar','SQL','V53__insert_agricultura_familiar.sql',0,'root','2026-12-24 14:40:21',1,1),(26,'54','create imagem produto','SQL','V54__create_imagem_produto.sql',-1767242134,'root','2026-12-24 14:40:21',211,1),(27,'55','create contas receber lixeira','SQL','V55__create_contas_receber_lixeira.sql',560980608,'root','2026-12-24 14:40:22',692,1);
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
INSERT INTO `fornecedor` VALUES (1,1),(3,2),(2,3),(4,7),(5,8);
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
) ENGINE=InnoDB AUTO_INCREMENT=24 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `imagem_introducao`
--

LOCK TABLES `imagem_introducao` WRITE;
/*!40000 ALTER TABLE `imagem_introducao` DISABLE KEYS */;
INSERT INTO `imagem_introducao` VALUES (19,'TelaFundo.png','fcc826a6-63c6-42cc-8898-a5245662ecd2.png','/imagem_introducao/fcc826a6-63c6-42cc-8898-a5245662ecd2.png','2026-12-27 21:33:01'),(21,'Alface-Crespa-1-1.jpg.webp','6179c2dd-fc0e-4da3-bae9-c982df37657e.webp','/imagem_introducao/6179c2dd-fc0e-4da3-bae9-c982df37657e.webp','2026-12-27 21:33:19'),(22,'alfaceamericana.jpeg','0c05d0bf-ad91-4e97-91d6-6d274f991b33.jpeg','/imagem_introducao/0c05d0bf-ad91-4e97-91d6-6d274f991b33.jpeg','2026-12-27 21:33:32'),(23,'recreio10.jpg','914a2af1-c48b-4873-9a64-c407433b9ac8.jpg','/imagem_introducao/914a2af1-c48b-4873-9a64-c407433b9ac8.jpg','2026-12-27 21:33:43');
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
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `imagem_produto`
--

LOCK TABLES `imagem_produto` WRITE;
/*!40000 ALTER TABLE `imagem_produto` DISABLE KEYS */;
INSERT INTO `imagem_produto` VALUES (1,1,'prod_1_240e1831.webp','/imagem_produto/prod_1_240e1831.webp','2026-12-27 21:06:33'),(2,2,'prod_2_fb89ec21.webp','/imagem_produto/prod_2_fb89ec21.webp','2026-12-27 21:06:56'),(4,11,'prod_11_7a4739e6.webp','/imagem_produto/prod_11_7a4739e6.webp','2026-12-27 21:07:36'),(5,12,'prod_12_5dadea2c.webp','/imagem_produto/prod_12_5dadea2c.webp','2026-12-27 21:08:17'),(6,14,'prod_14_475e5416.jpeg','/imagem_produto/prod_14_475e5416.jpeg','2026-12-27 21:26:50');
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
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `lixeira_geral`
--

LOCK TABLES `lixeira_geral` WRITE;
/*!40000 ALTER TABLE `lixeira_geral` DISABLE KEYS */;
INSERT INTO `lixeira_geral` VALUES (1,'CONTAS_PAGAR',1,'NF 5567 / UN (Parc. 1/12)','Lorenzetti S.A. Indústrias Brasileiras Eletrometalúrgicas',274.01,'{\"dataCancelamento\":null,\"dataLancamento\":\"2026-12-24T11:54:36\",\"dataPagamento\":\"2026-12-24T12:15:32\",\"dataVencimento\":\"2026-12-24\",\"formaPagamento\":\"CREDITO\",\"fornecedorId\":1,\"inpcAnualAplicado\":5.64,\"motivoCancelamento\":null,\"numeroEntrada\":\"1\",\"numeroNotaFiscal\":5567,\"numeroParcela\":1,\"serie\":\"UN\",\"status\":1,\"totalParcelas\":12,\"valorPago\":274.01,\"valorParcela\":274.01}','2026-12-24 12:15:51'),(2,'CONTAS_RECEBER',1,'NF 1 / UB  (Parc. 1/3)','Stefani Breda',133.29,'{\"cartaoAutorizacao\":null,\"cartaoBandeira\":\"VISA\",\"cartaoFinal\":null,\"cartaoNsu\":null,\"chavePix\":null,\"clienteId\":1,\"dataDevolucao\":null,\"dataLancamento\":\"2026-12-24T12:05:21\",\"dataPagamento\":\"2026-12-25T12:25:35\",\"dataVencimento\":\"2026-12-24\",\"formaPagamento\":\"CREDITO\",\"inpcAnualAplicado\":5.64,\"motivoDevolucao\":null,\"numeroNotaFiscal\":1,\"numeroParcela\":1,\"numeroPedido\":\"PED-1798124680790\",\"serie\":\"UB \",\"status\":1,\"totalParcelas\":3,\"valorPago\":133.29,\"valorParcela\":133.29}','2026-12-25 13:09:48'),(3,'CONTAS_RECEBER',2,'NF 1 / UB  (Parc. 2/3)','Stefani Breda',133.29,'{\"cartaoAutorizacao\":null,\"cartaoBandeira\":\"VISA\",\"cartaoFinal\":null,\"cartaoNsu\":null,\"chavePix\":null,\"clienteId\":1,\"dataDevolucao\":null,\"dataLancamento\":\"2026-12-24T12:05:21\",\"dataPagamento\":\"2026-12-25T14:46:16\",\"dataVencimento\":\"2027-01-23\",\"formaPagamento\":\"CREDITO\",\"inpcAnualAplicado\":5.64,\"motivoDevolucao\":null,\"numeroNotaFiscal\":1,\"numeroParcela\":2,\"numeroPedido\":\"PED-1798124680790\",\"serie\":\"UB \",\"status\":1,\"totalParcelas\":3,\"valorPago\":133.29,\"valorParcela\":133.29}','2026-12-25 14:46:30');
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
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `log_sistema`
--

LOCK TABLES `log_sistema` WRITE;
/*!40000 ALTER TABLE `log_sistema` DISABLE KEYS */;
INSERT INTO `log_sistema` VALUES (4,'2026-12-27 21:01:12','jose','ENTRADA','Entrada registrada - NF 343',1),(5,'2026-12-27 21:05:19','jose','ENTRADA','Entrada registrada - NF 6565',1),(6,'2026-12-27 21:20:13','jose','ENTRADA','Entrada registrada - NF 4545',1),(7,'2026-12-27 21:31:19','jose','FATURAMENTO','Venda faturada - Pedido PED-1798417825866',1),(8,'2026-12-27 21:35:20','jose','FATURAMENTO','Venda faturada - Pedido PED-1798418041226',1),(9,'2026-12-27 21:40:29','jose','FATURAMENTO','Venda faturada - Pedido PED-1798418390191',1),(10,'2026-12-27 21:44:33','vilmar','FATURAMENTO','Venda faturada - Pedido PED-1798418620300',1);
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
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `origemsistema`
--

LOCK TABLES `origemsistema` WRITE;
/*!40000 ALTER TABLE `origemsistema` DISABLE KEYS */;
INSERT INTO `origemsistema` VALUES (1,'Manaca Materiais de Construção Ltda','75103739000128','','','','82840160','Rua Sebastião Alves Ferreira','32','','Bairro Alto','Curitiba','PR','BRASIL','BRL','pt-BR','5','UB ',1,1);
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
) ENGINE=InnoDB AUTO_INCREMENT=15 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `produto`
--

LOCK TABLES `produto` WRITE;
/*!40000 ALTER TABLE `produto` DISABLE KEYS */;
INSERT INTO `produto` VALUES (1,'Chuveiro Elétrico Tradição 4 Temperaturas 5500W 127V Cromado Lorenzetti xxxxx','43443',1,9,0,325.78,434.00,'2026-12-24',10,9),(2,'Aquecedor LZ 1600 N','34345',1,9,0,1600.89,1714.56,'2026-12-25',12,12),(11,'alface','e33232',5,2,0,12.45,16.80,'2026-12-27',10,7),(12,'zinpass','3243243243',2,1,0,34.78,41.90,'2026-12-27',10,9),(13,'EndCoff - Pastilhas','7896004702346',4,1,0,136.78,145.89,'2026-12-27',12,12),(14,'Beterraba  da Terra','34343',5,2,0,10.78,13.56,'2026-12-27',14,11);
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
INSERT INTO `produto_farmacia` VALUES (12,'3223-1','2323','MIP','2323',2323.00),(13,'4343','43','MIP','434',434.00);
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
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `usuario`
--

LOCK TABLES `usuario` WRITE;
/*!40000 ALTER TABLE `usuario` DISABLE KEYS */;
INSERT INTO `usuario` VALUES (1,'jose','$2a$10$R5eYlXDMNTmio8SElW/E2.zH53Tbnh/E2O5M2yMtey5cWBmXLmJPi','adm',0),(2,'vilmar','$2a$10$Wgn3WM2LbfRrva7XWeShDOzF1JpGDoOPRfRlHlYV1qPlTvrw993nK','adm',0);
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

-- Dump completed on 2026-12-27 21:58:16
