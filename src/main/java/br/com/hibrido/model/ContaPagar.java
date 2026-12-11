package br.com.hibrido.model;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;


import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
@Entity
@Getter
@Setter

@Table(
	    name = "contas_pagar",
	    uniqueConstraints = {
	        @UniqueConstraint(
	            name = "uk_contas_pagar_titulo",
	            columnNames = {
	                "numero_nota_fiscal",
	                "serie",
	                "fornecedor_id",
	                "numero_parcela"
	            }
	        )
	    }
	)
	public class ContaPagar {

	    @Id
	    @GeneratedValue(strategy = GenerationType.IDENTITY)
	    private Long id;

	    @Column(name = "numero_entrada", nullable = false)
	    private String numeroEntrada;

	    @ManyToOne(fetch = FetchType.LAZY)
	    @JoinColumn(
	        name = "fornecedor_id",
	        nullable = false
	    )
	    private Fornecedor fornecedor;

	    @Column(name = "numero_nota_fiscal", nullable = false)
	    private Integer numeroNotaFiscal;

	    @Column(nullable = false, length = 10)
	    private String serie;

	    @Column(name = "numero_parcela", nullable = false)
	    private Integer numeroParcela;

	    @Column(name = "total_parcelas", nullable = false)
	    private Integer totalParcelas;

	    @Column(
	        name = "valor_parcela",
	        precision = 15,
	        scale = 2,
	        nullable = false
	    )
	    private BigDecimal valorParcela;

	    @Column(
	        name = "valor_pago",
	        precision = 15,
	        scale = 2,
	        nullable = false
	    )
	    private BigDecimal valorPago;

	    @Column(
	        name = "inpc_anual_aplicado",
	        precision = 5,
	        scale = 2
	    )
	    private BigDecimal inpcAnualAplicado;

	    @Column(name = "data_vencimento", nullable = false)
	    private LocalDate dataVencimento;

	    @Column(name = "data_pagamento")
	    private LocalDateTime dataPagamento;

	    @Column(name = "data_lancamento", nullable = false)
	    private LocalDateTime dataLancamento;

	    @Column(name = "forma_pagamento", nullable = false)
	    private String formaPagamento;

	    @Column(nullable = false)
	    private Integer status;

	    @Column(name = "data_cancelamento")
	    private LocalDateTime dataCancelamento;

	    @Column(name = "motivo_cancelamento")
	    private String motivoCancelamento;

	    @PrePersist
	    public void prePersist() {

	        if (valorPago == null) {
	            valorPago = BigDecimal.ZERO;
	        }

	        if (status == null) {
	            status = 1;
	        }

	        if (dataLancamento == null) {
	            dataLancamento =
	                LocalDateTime.now();
	        }
	    }

		
	}
	
	
	

