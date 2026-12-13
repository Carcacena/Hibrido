-- MySQL dump 10.13  Distrib 8.4.13, for Linux (x86_64)
--
-- Host: monorail.proxy.rlwy.net    Database: railway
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
  `documento` varchar(14) NOT NULL,
  `tipo_pessoa` char(1) NOT NULL DEFAULT 'J',
  `inscricao_estadual` varchar(15) DEFAULT NULL,
  `email` varchar(100) DEFAULT NULL,
  `telefone` varchar(20) DEFAULT NULL,
  `cep` varchar(8) NOT NULL,
  `logradouro` varchar(150) NOT NULL,
  `numero` varchar(20) NOT NULL,
  `complemento` varchar(100) DEFAULT NULL,
  `bairro` varchar(80) NOT NULL,
  `cidade` varchar(100) NOT NULL,
  `uf` varchar(2) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `documento` (`documento`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `cadastro_base`
--

LOCK TABLES `cadastro_base` WRITE;
/*!40000 ALTER TABLE `cadastro_base` DISABLE KEYS */;
INSERT INTO `cadastro_base` VALUES (1,'Francisca Maura Vilarino Godoy','23045833000174','J',NULL,'','','31555140','Rua Manoel Eustáquio','46','','Santa Amélia','Belo Horizonte','MG'),(2,'Francisco Jośe Alves Lemos','42717647791','F',NULL,'','','36708200','Rua Abaiba','30','','Abaíba','Leopoldina','MG'),(3,'Philips do Brasil Ltda','61086336014406','J',NULL,'','','37066440','Rua Otto Salgado','250','','Distrito Industrial Cláudio Galvão Nogueira','Varginha','MG'),(4,'Loja Maconica Recreio Unido N 34','17735648000109','J',NULL,'','','36740000','Rua João Perilo','74','','Centro','Recreio','MG');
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
) ENGINE=InnoDB AUTO_INCREMENT=13 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `carrinho`
--

LOCK TABLES `carrinho` WRITE;
/*!40000 ALTER TABLE `carrinho` DISABLE KEYS */;
INSERT INTO `carrinho` VALUES (5,'PED-1797016752623',1,1,1.000,1.50,1,'2026-12-11 16:19:44',2,'B!'),(6,'PED-1797049507758',1,1,1.000,1340.58,1,'2026-12-12 01:25:43',3,'B!'),(7,'PED-1797082474435',1,1,1.000,145.00,1,'2026-12-12 10:35:09',4,'B!'),(8,'PED-1797083406229',1,2,1.000,1600.81,1,'2026-12-12 10:50:38',5,'B!'),(9,'PED-1797111185127',1,1,1.000,13450.71,1,'2026-12-12 18:33:50',6,'B!'),(10,'PED-1797111185127',1,1,1.000,13450.71,2,'2026-12-12 21:29:35',6,'B!'),(11,'PED-1797153986533',2,4,1.000,171.00,1,'2026-12-13 06:27:37',7,'B!'),(12,'PED-1797153986533',2,3,1.000,1440.00,1,'2026-12-13 06:27:38',NULL,'1');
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
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `carrinho_impostos`
--

LOCK TABLES `carrinho_impostos` WRITE;
/*!40000 ALTER TABLE `carrinho_impostos` DISABLE KEYS */;
INSERT INTO `carrinho_impostos` VALUES (2,5,NULL,1.50,0.28,0.00,0.00,1.50,0.00,0.00,0.00,0.00,0.00,NULL,1.50),(3,6,NULL,1340.58,254.71,0.00,0.00,1340.58,0.00,0.00,0.00,0.00,0.00,NULL,1340.58),(4,7,NULL,145.00,27.55,0.00,0.00,145.00,0.00,0.00,0.00,0.00,0.00,NULL,145.00),(5,8,NULL,1600.81,304.15,0.00,0.00,1600.81,0.00,0.00,0.00,0.00,0.00,NULL,1600.81),(6,9,NULL,13450.71,1614.09,0.00,0.00,13450.71,0.00,0.00,0.00,0.00,0.00,NULL,13450.71),(7,11,NULL,1611.00,306.09,0.00,0.00,1611.00,0.00,0.00,0.00,0.00,0.00,NULL,1611.00);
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
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `carrinho_movimento`
--

LOCK TABLES `carrinho_movimento` WRITE;
/*!40000 ALTER TABLE `carrinho_movimento` DISABLE KEYS */;
INSERT INTO `carrinho_movimento` VALUES (3,5,1,'FATURAMENTO','2026-12-11 16:19:45'),(4,6,1,'FATURAMENTO','2026-12-12 01:25:44'),(5,7,1,'FATURAMENTO','2026-12-12 10:35:10'),(6,8,1,'FATURAMENTO','2026-12-12 10:50:38'),(7,9,1,'FATURAMENTO','2026-12-12 18:33:51'),(8,10,2,'DEVOLUCAO','2026-12-12 21:29:35'),(9,11,1,'FATURAMENTO','2026-12-13 06:27:38'),(10,12,1,'FATURAMENTO','2026-12-13 06:27:38');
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
) ENGINE=InnoDB AUTO_INCREMENT=14 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `categoria_produto`
--

LOCK TABLES `categoria_produto` WRITE;
/*!40000 ALTER TABLE `categoria_produto` DISABLE KEYS */;
INSERT INTO `categoria_produto` VALUES (13,'BICICLETA'),(12,'CERÂMICA'),(9,'ELÉTRICOS'),(1,'FARMÁCIA'),(8,'FERRAMENTAS'),(4,'JURÍDICO'),(10,'MARCENARIA'),(3,'ODONTOLOGIA'),(2,'PERFUME'),(11,'PINTURA/TINTAS'),(5,'PSICÓLOGO'),(7,'RESTAURANTE'),(6,'VETERINÁRIOS');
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
INSERT INTO `cliente` VALUES (1,2),(2,4);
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
) ENGINE=InnoDB AUTO_INCREMENT=61 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `contas_pagar`
--

LOCK TABLES `contas_pagar` WRITE;
/*!40000 ALTER TABLE `contas_pagar` DISABLE KEYS */;
INSERT INTO `contas_pagar` VALUES (3,'3',1,234343,'un',2,3,4134.54,0.00,5.64,'2027-01-11',NULL,'2026-12-12 00:48:11','CREDITO',1,NULL,NULL),(4,'3',1,234343,'un',3,3,4134.54,0.00,5.64,'2027-02-10',NULL,'2026-12-12 00:48:11','CREDITO',1,NULL,NULL),(6,'5',1,6789,'un',2,3,414.17,0.00,5.64,'2027-01-11',NULL,'2026-12-12 00:55:14','CREDITO',1,NULL,NULL),(7,'5',1,6789,'un',3,3,414.17,0.00,5.64,'2027-02-10',NULL,'2026-12-12 00:55:14','CREDITO',1,NULL,NULL),(9,'6',1,3456,'Un',2,12,1033.65,0.00,5.64,'2027-01-11',NULL,'2026-12-12 01:13:49','CREDITO',1,NULL,NULL),(10,'6',1,3456,'Un',3,12,1033.65,0.00,5.64,'2027-02-10',NULL,'2026-12-12 01:13:49','CREDITO',1,NULL,NULL),(11,'6',1,3456,'Un',4,12,1033.65,0.00,5.64,'2027-03-12',NULL,'2026-12-12 01:13:49','CREDITO',1,NULL,NULL),(12,'6',1,3456,'Un',5,12,1033.65,0.00,5.64,'2027-04-11',NULL,'2026-12-12 01:13:49','CREDITO',1,NULL,NULL),(13,'6',1,3456,'Un',6,12,1033.65,0.00,5.64,'2027-05-11',NULL,'2026-12-12 01:13:49','CREDITO',1,NULL,NULL),(14,'6',1,3456,'Un',7,12,1033.65,0.00,5.64,'2027-06-10',NULL,'2026-12-12 01:13:49','CREDITO',1,NULL,NULL),(15,'6',1,3456,'Un',8,12,1033.65,0.00,5.64,'2027-07-10',NULL,'2026-12-12 01:13:49','CREDITO',1,NULL,NULL),(16,'6',1,3456,'Un',9,12,1033.65,0.00,5.64,'2027-08-09',NULL,'2026-12-12 01:13:49','CREDITO',1,NULL,NULL),(17,'6',1,3456,'Un',10,12,1033.65,0.00,5.64,'2027-09-08',NULL,'2026-12-12 01:13:49','CREDITO',1,NULL,NULL),(18,'6',1,3456,'Un',11,12,1033.65,0.00,5.64,'2027-10-08',NULL,'2026-12-12 01:13:49','CREDITO',1,NULL,NULL),(19,'6',1,3456,'Un',12,12,1033.65,0.00,5.64,'2027-11-07',NULL,'2026-12-12 01:13:49','CREDITO',1,NULL,NULL),(21,'7',1,345,'Un',2,3,5379.39,0.00,5.64,'2027-01-11',NULL,'2026-12-12 01:16:46','CREDITO',1,NULL,NULL),(22,'7',1,345,'Un',3,3,5379.39,0.00,5.64,'2027-02-10',NULL,'2026-12-12 01:16:46','CREDITO',1,NULL,NULL),(23,'8',1,1233,'UN',1,3,413.80,0.00,5.64,'2026-12-12',NULL,'2026-12-12 08:30:01','CREDITO',1,NULL,NULL),(24,'8',1,1233,'UN',2,3,413.80,0.00,5.64,'2027-01-11',NULL,'2026-12-12 08:30:01','CREDITO',1,NULL,NULL),(25,'8',1,1233,'UN',3,3,413.80,0.00,5.64,'2027-02-10',NULL,'2026-12-12 08:30:01','CREDITO',1,NULL,NULL),(26,'9',2,4456,'UN',1,3,4134.54,0.00,5.64,'2026-12-12',NULL,'2026-12-12 11:04:00','CREDITO',1,NULL,NULL),(27,'9',2,4456,'UN',2,3,4134.54,0.00,5.64,'2027-01-11',NULL,'2026-12-12 11:04:00','CREDITO',1,NULL,NULL),(28,'9',2,4456,'UN',3,3,4134.54,0.00,5.64,'2027-02-10',NULL,'2026-12-12 11:04:00','CREDITO',1,NULL,NULL),(29,'10',2,321321,'un',1,3,4962.01,0.00,5.64,'2026-12-12',NULL,'2026-12-12 15:17:49','CREDITO',1,NULL,NULL),(30,'10',2,321321,'un',2,3,4962.01,0.00,5.64,'2027-01-11',NULL,'2026-12-12 15:17:49','CREDITO',1,NULL,NULL),(31,'10',2,321321,'un',3,3,4962.01,0.00,5.64,'2027-02-10',NULL,'2026-12-12 15:17:49','CREDITO',1,NULL,NULL),(32,'11',2,1956,'un',1,12,2306.61,0.00,5.64,'2026-12-12',NULL,'2026-12-12 16:41:31','CREDITO',1,NULL,NULL),(33,'11',2,1956,'un',2,12,2306.61,0.00,5.64,'2027-01-11',NULL,'2026-12-12 16:41:31','CREDITO',1,NULL,NULL),(34,'11',2,1956,'un',3,12,2306.61,0.00,5.64,'2027-02-10',NULL,'2026-12-12 16:41:31','CREDITO',1,NULL,NULL),(35,'11',2,1956,'un',4,12,2306.61,0.00,5.64,'2027-03-12',NULL,'2026-12-12 16:41:31','CREDITO',1,NULL,NULL),(36,'11',2,1956,'un',5,12,2306.61,0.00,5.64,'2027-04-11',NULL,'2026-12-12 16:41:31','CREDITO',1,NULL,NULL),(37,'11',2,1956,'un',6,12,2306.61,0.00,5.64,'2027-05-11',NULL,'2026-12-12 16:41:31','CREDITO',1,NULL,NULL),(38,'11',2,1956,'un',7,12,2306.61,0.00,5.64,'2027-06-10',NULL,'2026-12-12 16:41:31','CREDITO',1,NULL,NULL),(39,'11',2,1956,'un',8,12,2306.61,0.00,5.64,'2027-07-10',NULL,'2026-12-12 16:41:31','CREDITO',1,NULL,NULL),(40,'11',2,1956,'un',9,12,2306.61,0.00,5.64,'2027-08-09',NULL,'2026-12-12 16:41:31','CREDITO',1,NULL,NULL),(41,'11',2,1956,'un',10,12,2306.61,0.00,5.64,'2027-09-08',NULL,'2026-12-12 16:41:31','CREDITO',1,NULL,NULL),(42,'11',2,1956,'un',11,12,2306.61,0.00,5.64,'2027-10-08',NULL,'2026-12-12 16:41:31','CREDITO',1,NULL,NULL),(43,'11',2,1956,'un',12,12,2306.61,0.00,5.64,'2027-11-07',NULL,'2026-12-12 16:41:31','CREDITO',1,NULL,NULL),(44,'12',1,2026,'un',1,3,12818.07,0.00,5.64,'2026-12-12',NULL,'2026-12-12 16:44:42','CREDITO',1,NULL,NULL),(45,'12',1,2026,'un',2,3,12818.07,0.00,5.64,'2027-01-11',NULL,'2026-12-12 16:44:42','CREDITO',1,NULL,NULL),(46,'12',1,2026,'un',3,3,12818.07,0.00,5.64,'2027-02-10',NULL,'2026-12-12 16:44:42','CREDITO',1,NULL,NULL),(48,'14',1,7890,'UN',1,12,26.69,0.00,5.64,'2026-12-13',NULL,'2026-12-13 06:39:59','CREDITO',1,NULL,NULL),(49,'14',1,7890,'UN',2,12,26.69,0.00,5.64,'2027-01-12',NULL,'2026-12-13 06:39:59','CREDITO',1,NULL,NULL),(50,'14',1,7890,'UN',3,12,26.69,0.00,5.64,'2027-02-11',NULL,'2026-12-13 06:39:59','CREDITO',1,NULL,NULL),(51,'14',1,7890,'UN',4,12,26.69,0.00,5.64,'2027-03-13',NULL,'2026-12-13 06:39:59','CREDITO',1,NULL,NULL),(52,'14',1,7890,'UN',5,12,26.69,0.00,5.64,'2027-04-12',NULL,'2026-12-13 06:39:59','CREDITO',1,NULL,NULL),(53,'14',1,7890,'UN',6,12,26.69,0.00,5.64,'2027-05-12',NULL,'2026-12-13 06:39:59','CREDITO',1,NULL,NULL),(54,'14',1,7890,'UN',7,12,26.69,0.00,5.64,'2027-06-11',NULL,'2026-12-13 06:39:59','CREDITO',1,NULL,NULL),(55,'14',1,7890,'UN',8,12,26.69,0.00,5.64,'2027-07-11',NULL,'2026-12-13 06:39:59','CREDITO',1,NULL,NULL),(56,'14',1,7890,'UN',9,12,26.69,0.00,5.64,'2027-08-10',NULL,'2026-12-13 06:39:59','CREDITO',1,NULL,NULL),(57,'14',1,7890,'UN',10,12,26.69,0.00,5.64,'2027-09-09',NULL,'2026-12-13 06:39:59','CREDITO',1,NULL,NULL),(58,'14',1,7890,'UN',11,12,26.69,0.00,5.64,'2027-10-09',NULL,'2026-12-13 06:39:59','CREDITO',1,NULL,NULL),(59,'14',1,7890,'UN',12,12,26.69,0.00,5.64,'2027-11-08',NULL,'2026-12-13 06:39:59','CREDITO',1,NULL,NULL),(60,'15',3,54545,'UN',1,1,1770.05,0.00,0.00,'2026-12-13',NULL,'2026-12-13 07:01:48','DINHEIRO',1,NULL,NULL);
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
) ENGINE=InnoDB AUTO_INCREMENT=54 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `contas_receber`
--

LOCK TABLES `contas_receber` WRITE;
/*!40000 ALTER TABLE `contas_receber` DISABLE KEYS */;
INSERT INTO `contas_receber` VALUES (1,'PED-1797004130008',1,1,'B!',1,1,1.50,0.00,0.00,'2026-12-11',NULL,'2026-12-11 12:49:14','CREDITO',NULL,NULL,NULL,NULL,NULL,2,'2026-12-11 12:52:05','Devolução total do pedido'),(5,'PED-1797049507758',1,3,'B!',3,3,448.96,0.00,5.64,'2027-02-10',NULL,'2026-12-12 01:25:44','CREDITO','VISA',NULL,NULL,NULL,NULL,1,NULL,NULL),(7,'PED-1797082474435',1,4,'B!',2,12,12.14,12.14,5.64,'2027-01-11','2026-12-12 20:45:36','2026-12-12 10:35:10','CREDITO','VISA',NULL,NULL,NULL,NULL,1,NULL,NULL),(8,'PED-1797082474435',1,4,'B!',3,12,12.14,0.00,5.64,'2027-02-10',NULL,'2026-12-12 10:35:10','CREDITO','VISA',NULL,NULL,NULL,NULL,1,NULL,NULL),(9,'PED-1797082474435',1,4,'B!',4,12,12.14,0.00,5.64,'2027-03-12',NULL,'2026-12-12 10:35:10','CREDITO','VISA',NULL,NULL,NULL,NULL,1,NULL,NULL),(10,'PED-1797082474435',1,4,'B!',5,12,12.14,0.00,5.64,'2027-04-11',NULL,'2026-12-12 10:35:10','CREDITO','VISA',NULL,NULL,NULL,NULL,1,NULL,NULL),(11,'PED-1797082474435',1,4,'B!',6,12,12.14,0.00,5.64,'2027-05-11',NULL,'2026-12-12 10:35:10','CREDITO','VISA',NULL,NULL,NULL,NULL,1,NULL,NULL),(12,'PED-1797082474435',1,4,'B!',7,12,12.14,0.00,5.64,'2027-06-10',NULL,'2026-12-12 10:35:10','CREDITO','VISA',NULL,NULL,NULL,NULL,1,NULL,NULL),(13,'PED-1797082474435',1,4,'B!',8,12,12.14,0.00,5.64,'2027-07-10',NULL,'2026-12-12 10:35:10','CREDITO','VISA',NULL,NULL,NULL,NULL,1,NULL,NULL),(14,'PED-1797082474435',1,4,'B!',9,12,12.14,0.00,5.64,'2027-08-09',NULL,'2026-12-12 10:35:10','CREDITO','VISA',NULL,NULL,NULL,NULL,1,NULL,NULL),(15,'PED-1797082474435',1,4,'B!',10,12,12.14,0.00,5.64,'2027-09-08',NULL,'2026-12-12 10:35:10','CREDITO','VISA',NULL,NULL,NULL,NULL,1,NULL,NULL),(16,'PED-1797082474435',1,4,'B!',11,12,12.14,0.00,5.64,'2027-10-08',NULL,'2026-12-12 10:35:10','CREDITO','VISA',NULL,NULL,NULL,NULL,1,NULL,NULL),(17,'PED-1797082474435',1,4,'B!',12,12,12.14,0.00,5.64,'2027-11-07',NULL,'2026-12-12 10:35:10','CREDITO','VISA',NULL,NULL,NULL,NULL,1,NULL,NULL),(19,'PED-1797083406229',1,5,'B!',2,12,134.03,0.00,5.64,'2027-01-11',NULL,'2026-12-12 10:50:39','CREDITO','VISA',NULL,NULL,NULL,NULL,1,NULL,NULL),(20,'PED-1797083406229',1,5,'B!',3,12,134.03,0.00,5.64,'2027-02-10',NULL,'2026-12-12 10:50:39','CREDITO','VISA',NULL,NULL,NULL,NULL,1,NULL,NULL),(21,'PED-1797083406229',1,5,'B!',4,12,134.03,0.00,5.64,'2027-03-12',NULL,'2026-12-12 10:50:39','CREDITO','VISA',NULL,NULL,NULL,NULL,1,NULL,NULL),(22,'PED-1797083406229',1,5,'B!',5,12,134.03,0.00,5.64,'2027-04-11',NULL,'2026-12-12 10:50:39','CREDITO','VISA',NULL,NULL,NULL,NULL,1,NULL,NULL),(23,'PED-1797083406229',1,5,'B!',6,12,134.03,0.00,5.64,'2027-05-11',NULL,'2026-12-12 10:50:39','CREDITO','VISA',NULL,NULL,NULL,NULL,1,NULL,NULL),(24,'PED-1797083406229',1,5,'B!',7,12,134.03,0.00,5.64,'2027-06-10',NULL,'2026-12-12 10:50:39','CREDITO','VISA',NULL,NULL,NULL,NULL,1,NULL,NULL),(25,'PED-1797083406229',1,5,'B!',8,12,134.03,0.00,5.64,'2027-07-10',NULL,'2026-12-12 10:50:39','CREDITO','VISA',NULL,NULL,NULL,NULL,1,NULL,NULL),(26,'PED-1797083406229',1,5,'B!',9,12,134.03,0.00,5.64,'2027-08-09',NULL,'2026-12-12 10:50:39','CREDITO','VISA',NULL,NULL,NULL,NULL,1,NULL,NULL),(27,'PED-1797083406229',1,5,'B!',10,12,134.03,0.00,5.64,'2027-09-08',NULL,'2026-12-12 10:50:39','CREDITO','VISA',NULL,NULL,NULL,NULL,1,NULL,NULL),(28,'PED-1797083406229',1,5,'B!',11,12,134.03,0.00,5.64,'2027-10-08',NULL,'2026-12-12 10:50:39','CREDITO','VISA',NULL,NULL,NULL,NULL,1,NULL,NULL),(29,'PED-1797083406229',1,5,'B!',12,12,134.03,0.00,5.64,'2027-11-07',NULL,'2026-12-12 10:50:39','CREDITO','VISA',NULL,NULL,NULL,NULL,1,NULL,NULL),(31,'PED-1797111185127',1,6,'B!',2,12,1126.16,0.00,5.64,'2027-01-11',NULL,'2026-12-12 18:33:52','CREDITO','VISA',NULL,NULL,NULL,NULL,2,'2026-12-12 21:29:36','Devolução total do pedido'),(32,'PED-1797111185127',1,6,'B!',3,12,1126.16,0.00,5.64,'2027-02-10',NULL,'2026-12-12 18:33:52','CREDITO','VISA',NULL,NULL,NULL,NULL,2,'2026-12-12 21:29:36','Devolução total do pedido'),(33,'PED-1797111185127',1,6,'B!',4,12,1126.16,0.00,5.64,'2027-03-12',NULL,'2026-12-12 18:33:52','CREDITO','VISA',NULL,NULL,NULL,NULL,2,'2026-12-12 21:29:36','Devolução total do pedido'),(34,'PED-1797111185127',1,6,'B!',5,12,1126.16,0.00,5.64,'2027-04-11',NULL,'2026-12-12 18:33:52','CREDITO','VISA',NULL,NULL,NULL,NULL,2,'2026-12-12 21:29:36','Devolução total do pedido'),(35,'PED-1797111185127',1,6,'B!',6,12,1126.16,0.00,5.64,'2027-05-11',NULL,'2026-12-12 18:33:52','CREDITO','VISA',NULL,NULL,NULL,NULL,2,'2026-12-12 21:29:36','Devolução total do pedido'),(36,'PED-1797111185127',1,6,'B!',7,12,1126.16,0.00,5.64,'2027-06-10',NULL,'2026-12-12 18:33:52','CREDITO','VISA',NULL,NULL,NULL,NULL,2,'2026-12-12 21:29:36','Devolução total do pedido'),(37,'PED-1797111185127',1,6,'B!',8,12,1126.16,0.00,5.64,'2027-07-10',NULL,'2026-12-12 18:33:52','CREDITO','VISA',NULL,NULL,NULL,NULL,2,'2026-12-12 21:29:36','Devolução total do pedido'),(38,'PED-1797111185127',1,6,'B!',9,12,1126.16,0.00,5.64,'2027-08-09',NULL,'2026-12-12 18:33:52','CREDITO','VISA',NULL,NULL,NULL,NULL,2,'2026-12-12 21:29:36','Devolução total do pedido'),(39,'PED-1797111185127',1,6,'B!',10,12,1126.16,0.00,5.64,'2027-09-08',NULL,'2026-12-12 18:33:52','CREDITO','VISA',NULL,NULL,NULL,NULL,2,'2026-12-12 21:29:36','Devolução total do pedido'),(40,'PED-1797111185127',1,6,'B!',11,12,1126.16,0.00,5.64,'2027-10-08',NULL,'2026-12-12 18:33:52','CREDITO','VISA',NULL,NULL,NULL,NULL,2,'2026-12-12 21:29:36','Devolução total do pedido'),(41,'PED-1797111185127',1,6,'B!',12,12,1126.16,0.00,5.64,'2027-11-07',NULL,'2026-12-12 18:33:52','CREDITO','VISA',NULL,NULL,NULL,NULL,2,'2026-12-12 21:29:36','Devolução total do pedido'),(43,'PED-1797153986533',2,7,'B!',2,12,134.88,0.00,5.64,'2027-01-12',NULL,'2026-12-13 06:27:38','CREDITO','VISA',NULL,NULL,NULL,NULL,1,NULL,NULL),(44,'PED-1797153986533',2,7,'B!',3,12,134.88,0.00,5.64,'2027-02-11',NULL,'2026-12-13 06:27:38','CREDITO','VISA',NULL,NULL,NULL,NULL,1,NULL,NULL),(45,'PED-1797153986533',2,7,'B!',4,12,134.88,0.00,5.64,'2027-03-13',NULL,'2026-12-13 06:27:38','CREDITO','VISA',NULL,NULL,NULL,NULL,1,NULL,NULL),(46,'PED-1797153986533',2,7,'B!',5,12,134.88,0.00,5.64,'2027-04-12',NULL,'2026-12-13 06:27:38','CREDITO','VISA',NULL,NULL,NULL,NULL,1,NULL,NULL),(47,'PED-1797153986533',2,7,'B!',6,12,134.88,0.00,5.64,'2027-05-12',NULL,'2026-12-13 06:27:38','CREDITO','VISA',NULL,NULL,NULL,NULL,1,NULL,NULL),(48,'PED-1797153986533',2,7,'B!',7,12,134.88,0.00,5.64,'2027-06-11',NULL,'2026-12-13 06:27:38','CREDITO','VISA',NULL,NULL,NULL,NULL,1,NULL,NULL),(49,'PED-1797153986533',2,7,'B!',8,12,134.88,0.00,5.64,'2027-07-11',NULL,'2026-12-13 06:27:38','CREDITO','VISA',NULL,NULL,NULL,NULL,1,NULL,NULL),(50,'PED-1797153986533',2,7,'B!',9,12,134.88,0.00,5.64,'2027-08-10',NULL,'2026-12-13 06:27:38','CREDITO','VISA',NULL,NULL,NULL,NULL,1,NULL,NULL),(51,'PED-1797153986533',2,7,'B!',10,12,134.88,0.00,5.64,'2027-09-09',NULL,'2026-12-13 06:27:38','CREDITO','VISA',NULL,NULL,NULL,NULL,1,NULL,NULL),(52,'PED-1797153986533',2,7,'B!',11,12,134.88,0.00,5.64,'2027-10-09',NULL,'2026-12-13 06:27:38','CREDITO','VISA',NULL,NULL,NULL,NULL,1,NULL,NULL),(53,'PED-1797153986533',2,7,'B!',12,12,134.88,0.00,5.64,'2027-11-08',NULL,'2026-12-13 06:27:38','CREDITO','VISA',NULL,NULL,NULL,NULL,1,NULL,NULL);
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
) ENGINE=InnoDB AUTO_INCREMENT=16 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `entrada`
--

LOCK TABLES `entrada` WRITE;
/*!40000 ALTER TABLE `entrada` DISABLE KEYS */;
INSERT INTO `entrada` VALUES (2,'19565','UN','\'21\'21\'','2026-12-11',1,1),(4,'21323','un','3243','2026-12-12',1,1),(5,'6789','un','45454','2026-12-12',1,1),(6,'3456','Un','3356','2026-12-12',1,1),(7,'345','Un','4455','2026-12-12',1,1),(8,'1233','UN','13233','2026-12-12',1,1),(9,'4456','UN','335667','2026-12-12',2,1),(10,'321321','un','324324324','2026-12-12',2,1),(11,'1956','un','21321321','2026-12-12',2,1),(12,'2026-1','un','543543','2026-12-12',1,1),(13,'42242','UN','34354353','2026-12-13',3,1),(14,'7890','UN','5454543','2026-12-13',1,1),(15,'54545','UN','5454353','2026-12-13',3,1);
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
) ENGINE=InnoDB AUTO_INCREMENT=15 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `entrada_impostos`
--

LOCK TABLES `entrada_impostos` WRITE;
/*!40000 ALTER TABLE `entrada_impostos` DISABLE KEYS */;
INSERT INTO `entrada_impostos` VALUES (2,2,NULL,NULL,0.00,0.00,0.00,0.00,123.00,0.00,0.00,0.00,0.00,0.00,123.00),(4,5,NULL,NULL,0.00,0.00,0.00,0.00,1236.70,0.00,0.00,0.00,0.00,0.00,1236.70),(5,6,NULL,NULL,0.00,0.00,0.00,0.00,12345.80,0.00,0.00,0.00,0.00,0.00,12345.80),(6,7,NULL,NULL,0.00,0.00,0.00,0.00,16062.67,0.00,0.00,0.00,0.00,0.00,16062.67),(7,8,NULL,NULL,0.00,0.00,0.00,0.00,1235.60,0.00,0.00,0.00,0.00,0.00,1235.60),(8,9,NULL,NULL,0.00,0.00,0.00,0.00,12345.60,0.00,0.00,0.00,0.00,0.00,12345.60),(9,10,NULL,NULL,0.00,0.00,0.00,0.00,14816.40,0.00,0.00,0.00,0.00,0.00,14816.40),(10,11,NULL,NULL,0.00,0.00,0.00,0.00,27549.84,0.00,0.00,0.00,0.00,0.00,27549.84),(11,12,NULL,NULL,0.00,0.00,0.00,0.00,38274.32,0.00,0.00,0.00,0.00,0.00,38274.32),(12,13,NULL,NULL,17299.36,2940.89,0.00,0.00,17299.36,178.00,14.00,0.00,0.00,0.00,17491.36),(13,14,NULL,NULL,318.75,54.18,0.00,0.00,318.75,0.00,0.00,0.00,0.00,0.00,318.75),(14,15,NULL,NULL,1770.05,300.90,0.00,0.00,1770.05,0.00,0.00,0.00,0.00,0.00,1770.05);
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
) ENGINE=InnoDB AUTO_INCREMENT=18 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `entrada_movimento`
--

LOCK TABLES `entrada_movimento` WRITE;
/*!40000 ALTER TABLE `entrada_movimento` DISABLE KEYS */;
INSERT INTO `entrada_movimento` VALUES (2,2,1,'ENTRADA','2026-12-11 12:46:01'),(5,4,1,'ENTRADA','2026-12-12 00:53:37'),(6,5,1,'ENTRADA','2026-12-12 00:55:13'),(7,6,1,'ENTRADA','2026-12-12 01:13:48'),(8,7,1,'ENTRADA','2026-12-12 01:16:44'),(10,8,1,'ENTRADA','2026-12-12 08:29:59'),(11,9,1,'ENTRADA','2026-12-12 11:03:58'),(12,10,1,'ENTRADA','2026-12-12 15:17:48'),(13,11,1,'ENTRADA','2026-12-12 16:41:30'),(14,12,1,'ENTRADA','2026-12-12 16:44:41'),(15,13,1,'ENTRADA','2026-12-13 06:20:37'),(16,14,1,'ENTRADA','2026-12-13 06:39:58'),(17,15,1,'ENTRADA','2026-12-13 07:01:47');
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
) ENGINE=InnoDB AUTO_INCREMENT=21 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `entrada_produtos`
--

LOCK TABLES `entrada_produtos` WRITE;
/*!40000 ALTER TABLE `entrada_produtos` DISABLE KEYS */;
INSERT INTO `entrada_produtos` VALUES (2,2,1,100,1.23,1.50),(4,4,1,10,123456.00,1234.78),(5,5,1,10,123.67,234.78),(6,6,1,10,1234.58,1310.86),(7,7,1,13,1235.59,1340.58),(8,8,1,10,123.56,145.00),(9,9,2,10,1234.56,1450.89),(10,10,2,12,1234.70,1450.71),(11,11,2,10,1234.70,1350.80),(12,11,2,4,3800.71,3800.71),(13,12,2,10,2345.78,2800.71),(14,12,1,12,1234.71,13450.71),(15,13,4,10,169.00,171.00),(16,13,3,12,1300.78,1440.00),(17,14,1,5,14.89,16.10),(18,14,5,7,34.90,51.89),(19,15,3,1,1300.71,1450.69),(20,15,4,2,234.67,301.10);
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
INSERT INTO `flyway_schema_history` VALUES (1,'01','create usuario','SQL','V01__create_usuario.sql',65316158,'root','2026-12-11 15:20:12',56,1),(2,'02','insert  usuario','SQL','V02__insert__usuario.sql',-1586320344,'root','2026-12-11 15:20:12',24,1),(3,'07','create cadastro base','SQL','V07__create_cadastro_base.sql',1096723748,'root','2026-12-11 15:20:12',108,1),(4,'08','create origemsistema','SQL','V08__create_origemsistema.sql',-1298777,'root','2026-12-11 15:20:12',125,1),(5,'09','create fornecedor','SQL','V09__create_fornecedor.sql',1633501296,'root','2026-12-11 15:20:12',83,1),(6,'10','create cliente','SQL','V10__create_cliente.sql',797441823,'root','2026-12-11 15:20:13',116,1),(7,'11','create categoria produto','SQL','V11__create_categoria_produto.sql',-1525233000,'root','2026-12-11 15:20:13',132,1),(8,'12','create produto','SQL','V12__create_produto.sql',377226593,'root','2026-12-11 15:20:13',105,1),(9,'13','create produto farmacia','SQL','V13__create_produto_farmacia.sql',2001711653,'root','2026-12-11 15:20:13',81,1),(10,'14','insert produto farmacia','SQL','V14__insert_produto_farmacia.sql',824682302,'root','2026-12-11 15:20:13',18,1),(11,'20','create carrinho','SQL','V20__create_carrinho.sql',-385043037,'root','2026-12-11 15:20:13',162,1),(12,'21','create carrinho impostos','SQL','V21__create_carrinho_impostos.sql',868343793,'root','2026-12-11 15:20:14',121,1),(13,'22','create carrinho movimento','SQL','V22__create_carrinho_movimento.sql',-1908696063,'root','2026-12-11 15:20:14',114,1),(14,'30','create entrada','SQL','V30__create_entrada.sql',-249195197,'root','2026-12-11 15:20:14',82,1),(15,'31','create entrada impostos','SQL','V31__create_entrada_impostos.sql',-1235372982,'root','2026-12-11 15:20:14',96,1),(16,'32','create entrada produtos','SQL','V32__create_entrada_produtos.sql',-397755602,'root','2026-12-11 15:20:14',70,1),(17,'33','create entrada movimento','SQL','V33__create_entrada_movimento.sql',636051583,'root','2026-12-11 15:20:14',80,1),(18,'40','create contas receber','SQL','V40__create_contas_receber.sql',1596770894,'root','2026-12-11 15:20:15',120,1),(19,'41','create index cr status','SQL','V41__create_index_cr_status.sql',0,'root','2026-12-11 15:20:15',12,1),(20,'42','create contas pagar','SQL','V42__create_contas_pagar.sql',1235475003,'root','2026-12-11 15:20:15',74,1),(21,'43','create index cp status','SQL','V43__create_index_cp_status.sql',0,'root','2026-12-11 15:20:15',17,1),(22,'50','create imagem introducao','SQL','V50__create_imagem_introducao.sql',-776488108,'root','2026-12-11 15:20:15',71,1),(23,'51','create log sistema','SQL','V51__create_log_sistema.sql',-506081143,'root','2026-12-11 15:20:15',91,1),(24,'52','insert categorias fixas','SQL','V52__insert_categorias_fixas.sql',-1440669362,'root','2026-12-11 15:20:15',18,1),(25,'53','insert agricultura familiar','SQL','V53__insert_agricultura_familiar.sql',0,'root','2026-12-11 15:20:15',13,1),(26,'54','create imagem produto','SQL','V54__create_imagem_produto.sql',-1767242134,'root','2026-12-11 15:20:16',82,1),(27,'55','create contas receber lixeira','SQL','V55__create_contas_receber_lixeira.sql',560980608,'root','2026-12-11 15:20:16',712,1);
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
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `fornecedor`
--

LOCK TABLES `fornecedor` WRITE;
/*!40000 ALTER TABLE `fornecedor` DISABLE KEYS */;
INSERT INTO `fornecedor` VALUES (1,1),(2,2),(3,3);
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
) ENGINE=InnoDB AUTO_INCREMENT=26 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `imagem_introducao`
--

LOCK TABLES `imagem_introducao` WRITE;
/*!40000 ALTER TABLE `imagem_introducao` DISABLE KEYS */;
INSERT INTO `imagem_introducao` VALUES (1,'TelaFundo.png','985f9f9f-004d-4ab7-b38d-f28b01e03dfa.png','/imagem_introducao/985f9f9f-004d-4ab7-b38d-f28b01e03dfa.png','2026-12-11 12:22:13'),(2,'recreio10.jpg','54f715c5-9370-4e58-916c-6cea198ed699.jpg','/imagem_introducao/54f715c5-9370-4e58-916c-6cea198ed699.jpg','2026-12-12 10:51:07'),(3,'IMG_d1ac1fd2-577f-4fd8-a807-a43ceaff3de1.jpg','a2a386b3-149d-4741-8905-3ee9d08ca65b.jpg','/imagem_introducao/a2a386b3-149d-4741-8905-3ee9d08ca65b.jpg','2026-12-12 11:11:01'),(4,'televisor philps 32%22..jpeg','557881f5-0d40-439e-afbc-99651e18fca1.jpeg','/imagem_introducao/557881f5-0d40-439e-afbc-99651e18fca1.jpeg','2026-12-12 18:59:57'),(5,'Alface-Crespa-1-1.jpg.webp','fd0fcf8d-935e-4145-87ec-bb7072c50b50.webp','/imagem_introducao/fd0fcf8d-935e-4145-87ec-bb7072c50b50.webp','2026-12-12 20:18:45'),(6,'beterraba.jpeg','ba25de6e-d1c1-4a3e-8fd2-393d642b6321.jpeg','/imagem_introducao/ba25de6e-d1c1-4a3e-8fd2-393d642b6321.jpeg','2026-12-12 20:19:34'),(7,'bike.webp','cf66ac50-749f-43f4-95c6-f3c9f8013a9f.webp','/imagem_introducao/cf66ac50-749f-43f4-95c6-f3c9f8013a9f.webp','2026-12-12 20:20:14'),(8,'boiler200litros.jpg','6d9e1a6e-0ecd-469d-88a0-1190f55f739c.jpg','/imagem_introducao/6d9e1a6e-0ecd-469d-88a0-1190f55f739c.jpg','2026-12-12 20:20:29'),(9,'caneca.png','6253cae2-2cc3-472d-850e-f6f0bb448a52.png','/imagem_introducao/6253cae2-2cc3-472d-850e-f6f0bb448a52.png','2026-12-12 20:20:39'),(10,'carrinhomao.jpg','fd2756ce-bd6e-4e0d-b261-7227d82f1178.jpg','/imagem_introducao/fd2756ce-bd6e-4e0d-b261-7227d82f1178.jpg','2026-12-12 20:20:52'),(11,'desenho.png','853dbadf-aa27-4226-af47-8b08461ef8a2.png','/imagem_introducao/853dbadf-aa27-4226-af47-8b08461ef8a2.png','2026-12-12 20:21:03'),(12,'cobre.jpg','eb505d3d-3080-4a3c-aa88-3cbeffa58cd9.jpg','/imagem_introducao/eb505d3d-3080-4a3c-aa88-3cbeffa58cd9.jpg','2026-12-12 20:21:18'),(13,'desenho.png','9d6d342b-63e4-408a-8dc8-7f30dafa8bee.png','/imagem_introducao/9d6d342b-63e4-408a-8dc8-7f30dafa8bee.png','2026-12-12 20:21:38'),(14,'chuchu.jpg','2b5b4f1f-6ade-48c9-8280-1763f7995ecc.jpg','/imagem_introducao/2b5b4f1f-6ade-48c9-8280-1763f7995ecc.jpg','2026-12-12 20:21:49'),(15,'filtro5.jpeg','26cb40a6-d147-4abd-a000-8989fa3e678f.jpeg','/imagem_introducao/26cb40a6-d147-4abd-a000-8989fa3e678f.jpeg','2026-12-12 20:22:22'),(16,'Fogão Lenha Maestro N2 Chapa Ferro Fundido Chaminé Esquerdo Branco.webp','397da91a-3967-4647-b869-3a0437ffdad0.webp','/imagem_introducao/397da91a-3967-4647-b869-3a0437ffdad0.webp','2026-12-12 20:22:37'),(17,'homensTrabalhando.webp','664794d1-2480-4e1c-b25b-2dec976980ae.webp','/imagem_introducao/664794d1-2480-4e1c-b25b-2dec976980ae.webp','2026-12-12 20:22:53'),(18,'luna.jpg','7e429cbc-8a6a-4c90-9600-439b8aa1ee13.jpg','/imagem_introducao/7e429cbc-8a6a-4c90-9600-439b8aa1ee13.jpg','2026-12-12 20:23:06'),(19,'monark-10.jpg','4bd36ff3-6792-4f33-a1e6-1615559639ee.jpg','/imagem_introducao/4bd36ff3-6792-4f33-a1e6-1615559639ee.jpg','2026-12-12 20:23:20'),(20,'odontologia.jpg','3b77fc96-29a6-4c43-bddd-99c4910f0772.jpg','/imagem_introducao/3b77fc96-29a6-4c43-bddd-99c4910f0772.jpg','2026-12-12 20:23:31'),(21,'suvinil.jpg','37b28c06-d2b4-4b0f-8790-91658337552e.jpg','/imagem_introducao/37b28c06-d2b4-4b0f-8790-91658337552e.jpg','2026-12-12 20:23:45'),(22,'zinpass.webp','7e30f76c-647f-4de4-acff-472e919c4e5a.webp','/imagem_introducao/7e30f76c-647f-4de4-acff-472e919c4e5a.webp','2026-12-12 20:23:55'),(23,'viola 10 cordas.jpg','2a0ddd77-f33b-4484-b8cd-42ec1c0adebc.jpg','/imagem_introducao/2a0ddd77-f33b-4484-b8cd-42ec1c0adebc.jpg','2026-12-12 20:24:06'),(24,'vasocolonial.png','02118bb5-f06a-4a5a-baa6-9798ccf6457a.png','/imagem_introducao/02118bb5-f06a-4a5a-baa6-9798ccf6457a.png','2026-12-12 20:24:18'),(25,'fabricando vaso.webp','c199be98-a2bc-4a03-addc-a92fcd9a4be1.webp','/imagem_introducao/c199be98-a2bc-4a03-addc-a92fcd9a4be1.webp','2026-12-12 20:24:32');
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
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `imagem_produto`
--

LOCK TABLES `imagem_produto` WRITE;
/*!40000 ALTER TABLE `imagem_produto` DISABLE KEYS */;
INSERT INTO `imagem_produto` VALUES (1,1,'prod_1_8482cb23.webp','/imagem_produto/prod_1_8482cb23.webp','2026-12-11 12:44:45'),(2,2,'prod_2_21198dd6.jpg','/imagem_produto/prod_2_21198dd6.jpg','2026-12-12 10:49:54'),(3,3,'prod_3_c2814b9c.jpeg','/imagem_produto/prod_3_c2814b9c.jpeg','2026-12-12 20:15:22'),(4,4,'prod_4_1c646321.jpg','/imagem_produto/prod_4_1c646321.jpg','2026-12-13 06:22:43'),(5,5,'prod_5_40d2214d.webp','/imagem_produto/prod_5_40d2214d.webp','2026-12-13 06:35:26');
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
) ENGINE=InnoDB AUTO_INCREMENT=17 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `lixeira_geral`
--

LOCK TABLES `lixeira_geral` WRITE;
/*!40000 ALTER TABLE `lixeira_geral` DISABLE KEYS */;
INSERT INTO `lixeira_geral` VALUES (1,'CONTAS_PAGAR',1,'NF 19565 / UN (Parc. 1/1)','Francisca Maura Vilarino Godoy',123.00,'{\"dataCancelamento\":null,\"dataLancamento\":\"2026-12-11T12:46:01\",\"dataPagamento\":\"2026-12-11T12:49:50\",\"dataVencimento\":\"2026-12-11\",\"formaPagamento\":\"DINHEIRO\",\"fornecedorId\":1,\"inpcAnualAplicado\":0.00,\"motivoCancelamento\":null,\"numeroEntrada\":\"2\",\"numeroNotaFiscal\":19565,\"numeroParcela\":1,\"serie\":\"UN\",\"status\":1,\"totalParcelas\":1,\"valorPago\":123.00,\"valorParcela\":123.00}','2026-12-11 12:50:05'),(2,'ENTRADA',1,'NF \'121\'32 / UN','Francisca Maura Vilarino Godoy',123.00,'{\"chaveAcesso\":\"\'21\'21\'\",\"dataRecebimento\":\"2026-12-11\",\"fornecedorId\":1,\"impostos\":null,\"itens\":[{\"precoCusto\":1.23,\"precoVenda\":1.50,\"produtoId\":1,\"quantidade\":100}],\"numeroNota\":\"\'121\'32\",\"serie\":\"UN\",\"status\":2}','2026-12-11 12:51:38'),(3,'SAIDA',3,'Pedido PED-1797004130008 (NF 1 / B!)','Jooaquim Silveira',1.50,'{\"clienteId\":1,\"impostos\":{\"baseCalculoIcms\":1.50,\"baseCalculoIcmsSt\":0.00,\"outrasDespesasAcessorias\":0.00,\"valorDesconto\":0.00,\"valorFrete\":0.00,\"valorIcms\":0.28,\"valorIcmsSt\":0.00,\"valorIpi\":0.00,\"valorSeguro\":0.00,\"valorTotalNota\":1.50,\"valorTotalProdutos\":1.50},\"linhas\":[{\"dataCriacao\":\"2026-12-11T12:49:13\",\"numeroNotaFiscal\":1,\"precoPraticado\":1.50,\"produtoId\":1,\"quantidade\":1.000,\"serie\":\"B!\",\"status\":1},{\"dataCriacao\":\"2026-12-11T12:52:04\",\"numeroNotaFiscal\":1,\"precoPraticado\":1.50,\"produtoId\":1,\"quantidade\":1.000,\"serie\":\"B!\",\"status\":2}],\"numeroPedido\":\"PED-1797004130008\"}','2026-12-11 16:18:11'),(4,'CONTAS_RECEBER',2,'NF 2 / B! (Parc. 1/1)','Jooaquim Silveira',1.50,'{\"cartaoAutorizacao\":null,\"cartaoBandeira\":null,\"cartaoFinal\":null,\"cartaoNsu\":null,\"chavePix\":null,\"clienteId\":1,\"dataDevolucao\":null,\"dataLancamento\":\"2026-12-11T16:19:45\",\"dataPagamento\":\"2026-12-11T16:20:14\",\"dataVencimento\":\"2026-12-09\",\"formaPagamento\":\"DINHEIRO\",\"inpcAnualAplicado\":0.00,\"motivoDevolucao\":null,\"numeroNotaFiscal\":2,\"numeroParcela\":1,\"numeroPedido\":\"PED-1797016752623\",\"serie\":\"B!\",\"status\":1,\"totalParcelas\":1,\"valorPago\":1.50,\"valorParcela\":1.50}','2026-12-11 16:20:45'),(5,'CONTAS_PAGAR',5,'NF 6789 / un (Parc. 1/3)','Francisca Maura Vilarino Godoy',414.17,'{\"dataCancelamento\":null,\"dataLancamento\":\"2026-12-12T00:55:14\",\"dataPagamento\":\"2026-12-12T01:17:45\",\"dataVencimento\":\"2026-12-12\",\"formaPagamento\":\"CREDITO\",\"fornecedorId\":1,\"inpcAnualAplicado\":5.64,\"motivoCancelamento\":null,\"numeroEntrada\":\"5\",\"numeroNotaFiscal\":6789,\"numeroParcela\":1,\"serie\":\"un\",\"status\":1,\"totalParcelas\":3,\"valorPago\":414.17,\"valorParcela\":414.17}','2026-12-12 01:17:57'),(6,'CONTAS_PAGAR',2,'NF 234343 / un (Parc. 1/3)','Francisca Maura Vilarino Godoy',4134.54,'{\"dataCancelamento\":null,\"dataLancamento\":\"2026-12-12T00:48:11\",\"dataPagamento\":\"2026-12-12T01:19:57\",\"dataVencimento\":\"2026-12-12\",\"formaPagamento\":\"CREDITO\",\"fornecedorId\":1,\"inpcAnualAplicado\":5.64,\"motivoCancelamento\":null,\"numeroEntrada\":\"3\",\"numeroNotaFiscal\":234343,\"numeroParcela\":1,\"serie\":\"un\",\"status\":1,\"totalParcelas\":3,\"valorPago\":4134.54,\"valorParcela\":4134.54}','2026-12-12 01:20:05'),(7,'CONTAS_PAGAR',20,'NF 345 / Un (Parc. 1/3)','Francisca Maura Vilarino Godoy',5379.39,'{\"dataCancelamento\":null,\"dataLancamento\":\"2026-12-12T01:16:46\",\"dataPagamento\":\"2026-12-12T01:19:49\",\"dataVencimento\":\"2026-12-12\",\"formaPagamento\":\"CREDITO\",\"fornecedorId\":1,\"inpcAnualAplicado\":5.64,\"motivoCancelamento\":null,\"numeroEntrada\":\"7\",\"numeroNotaFiscal\":345,\"numeroParcela\":1,\"serie\":\"Un\",\"status\":1,\"totalParcelas\":3,\"valorPago\":5379.39,\"valorParcela\":5379.39}','2026-12-12 01:20:23'),(8,'ENTRADA',3,'NF 234343 / un','Francisca Maura Vilarino Godoy',12345.60,'{\"chaveAcesso\":\"3243243\",\"dataRecebimento\":\"2026-12-12\",\"fornecedorId\":1,\"impostos\":null,\"itens\":[{\"precoCusto\":1234.56,\"precoVenda\":1310.45,\"produtoId\":1,\"quantidade\":10}],\"numeroNota\":\"234343\",\"serie\":\"un\",\"status\":2}','2026-12-12 01:21:43'),(9,'CONTAS_PAGAR',8,'NF 3456 / Un (Parc. 1/12)','Francisca Maura Vilarino Godoy',1033.65,'{\"dataCancelamento\":null,\"dataLancamento\":\"2026-12-12T01:13:49\",\"dataPagamento\":\"2026-12-12T01:22:34\",\"dataVencimento\":\"2026-12-12\",\"formaPagamento\":\"CREDITO\",\"fornecedorId\":1,\"inpcAnualAplicado\":5.64,\"motivoCancelamento\":null,\"numeroEntrada\":\"6\",\"numeroNotaFiscal\":3456,\"numeroParcela\":1,\"serie\":\"Un\",\"status\":1,\"totalParcelas\":12,\"valorPago\":1033.65,\"valorParcela\":1033.65}','2026-12-12 01:22:45'),(10,'CONTAS_RECEBER',3,'NF 3 / B! (Parc. 1/3)','Jooaquim Silveira',448.96,'{\"cartaoAutorizacao\":null,\"cartaoBandeira\":\"VISA\",\"cartaoFinal\":null,\"cartaoNsu\":null,\"chavePix\":null,\"clienteId\":1,\"dataDevolucao\":null,\"dataLancamento\":\"2026-12-12T01:25:44\",\"dataPagamento\":\"2026-12-12T01:26:02\",\"dataVencimento\":\"2026-12-12\",\"formaPagamento\":\"CREDITO\",\"inpcAnualAplicado\":5.64,\"motivoDevolucao\":null,\"numeroNotaFiscal\":3,\"numeroParcela\":1,\"numeroPedido\":\"PED-1797049507758\",\"serie\":\"B!\",\"status\":1,\"totalParcelas\":3,\"valorPago\":448.96,\"valorParcela\":448.96}','2026-12-12 01:26:14'),(11,'CONTAS_RECEBER',4,'NF 3 / B! (Parc. 2/3)','Jooaquim Silveira',448.96,'{\"cartaoAutorizacao\":null,\"cartaoBandeira\":\"VISA\",\"cartaoFinal\":null,\"cartaoNsu\":null,\"chavePix\":null,\"clienteId\":1,\"dataDevolucao\":null,\"dataLancamento\":\"2026-12-12T01:25:44\",\"dataPagamento\":\"2026-12-12T01:28:43\",\"dataVencimento\":\"2027-01-11\",\"formaPagamento\":\"CREDITO\",\"inpcAnualAplicado\":5.64,\"motivoDevolucao\":null,\"numeroNotaFiscal\":3,\"numeroParcela\":2,\"numeroPedido\":\"PED-1797049507758\",\"serie\":\"B!\",\"status\":1,\"totalParcelas\":3,\"valorPago\":448.96,\"valorParcela\":448.96}','2026-12-12 01:28:51'),(12,'CONTAS_RECEBER',6,'NF 4 / B! (Parc. 1/12)','Jooaquim Silveira',12.14,'{\"cartaoAutorizacao\":null,\"cartaoBandeira\":\"VISA\",\"cartaoFinal\":null,\"cartaoNsu\":null,\"chavePix\":null,\"clienteId\":1,\"dataDevolucao\":null,\"dataLancamento\":\"2026-12-12T10:35:10\",\"dataPagamento\":\"2026-12-12T10:40:54\",\"dataVencimento\":\"2026-12-10\",\"formaPagamento\":\"CREDITO\",\"inpcAnualAplicado\":5.64,\"motivoDevolucao\":null,\"numeroNotaFiscal\":4,\"numeroParcela\":1,\"numeroPedido\":\"PED-1797082474435\",\"serie\":\"B!\",\"status\":1,\"totalParcelas\":12,\"valorPago\":12.14,\"valorParcela\":12.14}','2026-12-12 10:41:02'),(13,'CONTAS_RECEBER',18,'NF 5 / B! (Parc. 1/12)','Francisco Jośe Alves Lemos',134.03,'{\"cartaoAutorizacao\":null,\"cartaoBandeira\":\"VISA\",\"cartaoFinal\":null,\"cartaoNsu\":null,\"chavePix\":null,\"clienteId\":1,\"dataDevolucao\":null,\"dataLancamento\":\"2026-12-12T10:50:39\",\"dataPagamento\":\"2026-12-12T11:07:05\",\"dataVencimento\":\"2026-12-12\",\"formaPagamento\":\"CREDITO\",\"inpcAnualAplicado\":5.64,\"motivoDevolucao\":null,\"numeroNotaFiscal\":5,\"numeroParcela\":1,\"numeroPedido\":\"PED-1797083406229\",\"serie\":\"B!\",\"status\":1,\"totalParcelas\":12,\"valorPago\":134.03,\"valorParcela\":134.03}','2026-12-12 11:07:18'),(14,'CONTAS_RECEBER',30,'NF 6 / B! (Parc. 1/12)','Francisco Jośe Alves Lemos',1126.16,'{\"cartaoAutorizacao\":null,\"cartaoBandeira\":\"VISA\",\"cartaoFinal\":null,\"cartaoNsu\":null,\"chavePix\":null,\"clienteId\":1,\"dataDevolucao\":null,\"dataLancamento\":\"2026-12-12T18:33:52\",\"dataPagamento\":\"2026-12-12T20:16:57\",\"dataVencimento\":\"2026-12-12\",\"formaPagamento\":\"CREDITO\",\"inpcAnualAplicado\":5.64,\"motivoDevolucao\":null,\"numeroNotaFiscal\":6,\"numeroParcela\":1,\"numeroPedido\":\"PED-1797111185127\",\"serie\":\"B!\",\"status\":1,\"totalParcelas\":12,\"valorPago\":1126.16,\"valorParcela\":1126.16}','2026-12-12 20:17:05'),(15,'CONTAS_RECEBER',42,'NF 7 / B! (Parc. 1/12)','Loja Maconica Recreio Unido N 34',134.88,'{\"cartaoAutorizacao\":null,\"cartaoBandeira\":\"VISA\",\"cartaoFinal\":null,\"cartaoNsu\":null,\"chavePix\":null,\"clienteId\":2,\"dataDevolucao\":null,\"dataLancamento\":\"2026-12-13T06:27:38\",\"dataPagamento\":\"2026-12-13T06:28:10\",\"dataVencimento\":\"2026-12-13\",\"formaPagamento\":\"CREDITO\",\"inpcAnualAplicado\":5.64,\"motivoDevolucao\":null,\"numeroNotaFiscal\":7,\"numeroParcela\":1,\"numeroPedido\":\"PED-1797153986533\",\"serie\":\"B!\",\"status\":1,\"totalParcelas\":12,\"valorPago\":134.88,\"valorParcela\":134.88}','2026-12-13 06:28:52'),(16,'CONTAS_PAGAR',47,'NF 42242 / UN (Parc. 1/1)','Philips do Brasil Ltda',17491.36,'{\"dataCancelamento\":null,\"dataLancamento\":\"2026-12-13T06:20:38\",\"dataPagamento\":\"2026-12-13T06:29:47\",\"dataVencimento\":\"2026-12-13\",\"formaPagamento\":\"DEBITO\",\"fornecedorId\":3,\"inpcAnualAplicado\":0.00,\"motivoCancelamento\":null,\"numeroEntrada\":\"13\",\"numeroNotaFiscal\":42242,\"numeroParcela\":1,\"serie\":\"UN\",\"status\":1,\"totalParcelas\":1,\"valorPago\":17491.36,\"valorParcela\":17491.36}','2026-12-13 06:29:55');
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
) ENGINE=InnoDB AUTO_INCREMENT=28 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `log_sistema`
--

LOCK TABLES `log_sistema` WRITE;
/*!40000 ALTER TABLE `log_sistema` DISABLE KEYS */;
INSERT INTO `log_sistema` VALUES (1,'2026-12-11 12:45:40','jose','ENTRADA','Entrada registrada - NF \'121\'32',1),(2,'2026-12-11 12:46:01','jose','ENTRADA','Entrada registrada - NF 19565',1),(3,'2026-12-11 12:49:14','jose','FATURAMENTO','Venda faturada - Pedido PED-1797004130008',1),(4,'2026-12-11 12:50:36','jose','DEVOLUCAO_ENTRADA','Devolução da entrada - NF \'121\'32',1),(5,'2026-12-11 12:51:38','jose','EXCLUSAO_ENTRADA_LIXEIRA','Nota de entrada devolvida enviada para a lixeira - ID 1',1),(6,'2026-12-11 16:18:11','jose','EXCLUSAO_SAIDA_LIXEIRA','Pedido devolvido enviado para a lixeira - Pedido PED-1797004130008',1),(7,'2026-12-11 16:19:45','jose','FATURAMENTO','Venda faturada - Pedido PED-1797016752623',1),(8,'2026-12-12 00:48:10','jose','ENTRADA','Entrada registrada - NF 234343',1),(9,'2026-12-12 00:53:37','jose','ENTRADA','Entrada registrada - NF 21323',1),(10,'2026-12-12 00:55:13','jose','ENTRADA','Entrada registrada - NF 6789',1),(11,'2026-12-12 01:13:48','jose','ENTRADA','Entrada registrada - NF 3456',1),(12,'2026-12-12 01:16:44','jose','ENTRADA','Entrada registrada - NF 345',1),(13,'2026-12-12 01:19:12','jose','DEVOLUCAO_ENTRADA','Devolução da entrada - NF 234343',1),(14,'2026-12-12 01:21:43','jose','EXCLUSAO_ENTRADA_LIXEIRA','Nota de entrada devolvida enviada para a lixeira - ID 3',1),(15,'2026-12-12 01:25:44','jose','FATURAMENTO','Venda faturada - Pedido PED-1797049507758',1),(16,'2026-12-12 08:30:00','jose','ENTRADA','Entrada registrada - NF 1233',1),(17,'2026-12-12 10:35:10','jose','FATURAMENTO','Venda faturada - Pedido PED-1797082474435',1),(18,'2026-12-12 10:50:38','jose','FATURAMENTO','Venda faturada - Pedido PED-1797083406229',1),(19,'2026-12-12 11:03:59','jose','ENTRADA','Entrada registrada - NF 4456',1),(20,'2026-12-12 15:17:48','jose','ENTRADA','Entrada registrada - NF 321321',1),(21,'2026-12-12 16:41:30','jose','ENTRADA','Entrada registrada - NF 1956',1),(22,'2026-12-12 16:44:41','jose','ENTRADA','Entrada registrada - NF 2026-1',1),(23,'2026-12-12 18:33:51','jose','FATURAMENTO','Venda faturada - Pedido PED-1797111185127',1),(24,'2026-12-13 06:20:37','jose','ENTRADA','Entrada registrada - NF 42242',1),(25,'2026-12-13 06:27:38','jose','FATURAMENTO','Venda faturada - Pedido PED-1797153986533',1),(26,'2026-12-13 06:39:58','jose','ENTRADA','Entrada registrada - NF 7890',1),(27,'2026-12-13 07:01:47','jose','ENTRADA','Entrada registrada - NF 54545',1);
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
  `cnpj` varchar(14) NOT NULL,
  `inscricao_estadual` varchar(15) DEFAULT NULL,
  `email` varchar(100) DEFAULT NULL,
  `telefone` varchar(20) DEFAULT NULL,
  `cep` varchar(8) NOT NULL,
  `logradouro` varchar(150) NOT NULL,
  `numero` varchar(20) NOT NULL,
  `complemento` varchar(100) DEFAULT NULL,
  `bairro` varchar(80) NOT NULL,
  `cidade` varchar(100) NOT NULL,
  `uf` varchar(2) NOT NULL,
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
INSERT INTO `origemsistema` VALUES (1,'Keyla Paula de Moraes & Cia Ltda','42953411000141','','','','36740000','Rua Ramom Vicente','85','','Avenida','Recreio','MG','7','B!',1,1);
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
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `produto`
--

LOCK TABLES `produto` WRITE;
/*!40000 ALTER TABLE `produto` DISABLE KEYS */;
INSERT INTO `produto` VALUES (1,'Massa Cerâmicsa','1\'2121\'',1,12,0,14.89,16.10,'2026-11-30',5,167),(2,'Bicicleta Monark 10','33434',2,13,0,2345.78,2800.71,'2026-12-08',10,55),(3,'Smart TV Philips 43\'\', LED, Full HD','1213213',3,9,0,1300.71,1450.69,'2026-12-12',1,36),(4,'Philips Aparador e Barbeador Elétrico Série 3000 All-in-One 9 em 1','1233',3,9,0,234.67,301.10,'2026-12-13',2,11),(5,'Argila 10kg Natural Para Modelar Escultura Artesanato','242342',1,12,0,34.90,51.89,'2026-12-13',7,7);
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
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-12-13  8:14:46
