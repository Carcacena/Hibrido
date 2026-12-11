package br.com.hibrido.service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Service;

import br.com.hibrido.dto.ContaPagarBackupDTO;
import br.com.hibrido.dto.ContaReceberBackupDTO;
import br.com.hibrido.dto.EntradaBackupDTO;
import br.com.hibrido.dto.SaidaBackupDTO;
import br.com.hibrido.model.Carrinho;
import br.com.hibrido.model.CarrinhoImpostos;
import br.com.hibrido.model.Cliente;
import br.com.hibrido.model.ContaPagar;
import br.com.hibrido.model.ContaReceber;
import br.com.hibrido.model.Entrada;
import br.com.hibrido.model.EntradaProdutos;
import br.com.hibrido.model.Fornecedor;
import br.com.hibrido.model.LixeiraGeral;
import br.com.hibrido.model.Produto;
import br.com.hibrido.repository.CarrinhoImpostosRepository;
import br.com.hibrido.repository.CarrinhoRepository;
import br.com.hibrido.repository.ClienteRepository;
import br.com.hibrido.repository.ContaReceberRepository;
import br.com.hibrido.repository.ContasPagarRepository;
import br.com.hibrido.repository.EntradaRepository;
import br.com.hibrido.repository.FornecedorRepository;
import br.com.hibrido.repository.LixeiraGeralRepository;
import br.com.hibrido.repository.ProdutoRepository;
import jakarta.transaction.Transactional;
import tools.jackson.databind.json.JsonMapper;


@Service
public class LixeiraGeralService {

	private final LixeiraGeralRepository lixeiraRepository;
    private final ContaReceberRepository contaReceberRepository;
    private final ContasPagarRepository contasPagarRepository; // <-- ADICIONAR
    private final ClienteRepository clienteRepository;
    private final EntradaRepository entradaRepository;
    private final FornecedorRepository fornecedorRepository;
    private final ProdutoRepository produtoRepository;
    private final CarrinhoRepository carrinhoRepository;
    private final CarrinhoImpostosRepository carrinhoImpostosRepository;

    private final JsonMapper objectMapper = JsonMapper.builder().build();
     
    public LixeiraGeralService(
            LixeiraGeralRepository lixeiraRepository,
            ContaReceberRepository contaReceberRepository,
            ContasPagarRepository contasPagarRepository,
            ClienteRepository clienteRepository,
            EntradaRepository entradaRepository,
            FornecedorRepository fornecedorRepository,
            ProdutoRepository produtoRepository,
            CarrinhoRepository carrinhoRepository,
            CarrinhoImpostosRepository carrinhoImpostosRepository) {
        this.lixeiraRepository = lixeiraRepository;
        this.contaReceberRepository = contaReceberRepository;
        this.contasPagarRepository = contasPagarRepository;
        this.clienteRepository = clienteRepository;
        this.entradaRepository = entradaRepository;
        this.fornecedorRepository = fornecedorRepository;
        this.produtoRepository = produtoRepository;
        this.carrinhoRepository = carrinhoRepository;
        this.carrinhoImpostosRepository = carrinhoImpostosRepository;
    }


    public List<LixeiraGeral> listarTodos() {
        return lixeiraRepository.findAllByOrderByDataExclusaoDesc();
    }
    
    @Transactional
    public void arquivarContaReceber(ContaReceber conta) {
        try {
            ContaReceberBackupDTO backup = new ContaReceberBackupDTO();
            backup.setNumeroPedido(conta.getNumeroPedido());
            backup.setClienteId(conta.getCliente().getId());
            backup.setNumeroNotaFiscal(conta.getNumeroNotaFiscal());
            backup.setSerie(conta.getSerie());
            backup.setNumeroParcela(conta.getNumeroParcela());
            backup.setTotalParcelas(conta.getTotalParcelas());
            backup.setValorParcela(conta.getValorParcela());
            backup.setValorPago(conta.getValorPago());
            backup.setInpcAnualAplicado(conta.getInpcAnualAplicado());
            backup.setDataVencimento(conta.getDataVencimento());
            backup.setDataPagamento(conta.getDataPagamento());
            backup.setDataLancamento(conta.getDataLancamento());
            backup.setFormaPagamento(conta.getFormaPagamento());
            backup.setCartaoBandeira(conta.getCartaoBandeira());
            backup.setCartaoFinal(conta.getCartaoFinal());
            backup.setCartaoAutorizacao(conta.getCartaoAutorizacao());
            backup.setCartaoNsu(conta.getCartaoNsu());
            backup.setChavePix(conta.getChavePix());
            backup.setStatus(conta.getStatus());
            backup.setDataDevolucao(conta.getDataDevolucao());
            backup.setMotivoDevolucao(conta.getMotivoDevolucao());

            LixeiraGeral registro = new LixeiraGeral();
            registro.setModulo("CONTAS_RECEBER");
            registro.setIdOriginal(conta.getId());
            registro.setTituloResumo(
                "NF " + conta.getNumeroNotaFiscal() + " / " + conta.getSerie() +
                " (Parc. " + conta.getNumeroParcela() + "/" + conta.getTotalParcelas() + ")"
            );
            String nomeCliente = (conta.getCliente() != null && conta.getCliente().getCadastroBase() != null)
                    ? conta.getCliente().getCadastroBase().getNome()
                    : "Cliente ID " + conta.getCliente().getId();

            registro.setSubtituloResumo(nomeCliente);
            registro.setValorTotal(conta.getValorParcela());
            registro.setDadosJson(objectMapper.writeValueAsString(backup));
            registro.setDataExclusao(LocalDateTime.now());

            lixeiraRepository.save(registro);
        } catch (Exception e) {
            throw new RuntimeException("Erro ao arquivar Conta a Receber na lixeira: " + e.getMessage());
        }
    }

     
    
    @Transactional
    public void arquivarEntrada(Entrada entrada) {
        try {
            EntradaBackupDTO backup = new EntradaBackupDTO();
            backup.setNumeroNota(entrada.getNumeroNota());
            backup.setSerie(entrada.getSerie());
            backup.setChaveAcesso(entrada.getChaveAcesso());
            backup.setDataRecebimento(entrada.getDataRecebimento());
            backup.setStatus(entrada.getStatus());
            backup.setFornecedorId(entrada.getFornecedor().getId());

            List<EntradaBackupDTO.ItemBackupDTO> itensDto = new ArrayList<>();
            if (entrada.getItens() != null) {
                for (EntradaProdutos ep : entrada.getItens()) {
                    EntradaBackupDTO.ItemBackupDTO itemDto = new EntradaBackupDTO.ItemBackupDTO();
                    itemDto.setProdutoId(ep.getProduto().getId());
                    itemDto.setQuantidade(ep.getQuantidade());
                    itemDto.setPrecoCusto(ep.getPrecoCusto());
                    itemDto.setPrecoVenda(ep.getPrecoVenda());
                    itensDto.add(itemDto);
                }
            }
            backup.setItens(itensDto);

            String nomeFornecedor = (entrada.getFornecedor() != null && entrada.getFornecedor().getCadastroBase() != null)
                    ? entrada.getFornecedor().getCadastroBase().getNome()
                    : "Fornecedor ID " + entrada.getFornecedor().getId();

            LixeiraGeral registro = new LixeiraGeral();
            registro.setModulo("ENTRADA");
            registro.setIdOriginal(entrada.getId());
            registro.setTituloResumo("NF " + entrada.getNumeroNota() + " / " + entrada.getSerie());
            registro.setSubtituloResumo(nomeFornecedor);
            registro.setValorTotal(entrada.getValorTotal());
            registro.setDadosJson(objectMapper.writeValueAsString(backup));
            registro.setDataExclusao(LocalDateTime.now());

            lixeiraRepository.save(registro);
        } catch (Exception e) {
            throw new RuntimeException("Erro ao arquivar Entrada na lixeira", e);
        }
    }

    @Transactional
    public void restaurar(Long id) {
        LixeiraGeral item = lixeiraRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Registro não encontrado na lixeira."));

        try {
            if ("CONTAS_RECEBER".equalsIgnoreCase(item.getModulo())) {
                ContaReceberBackupDTO b = objectMapper.readValue(item.getDadosJson(), ContaReceberBackupDTO.class);

                boolean jaExiste = contaReceberRepository.existsByNumeroNotaFiscalAndSerieAndClienteIdAndNumeroParcela(
                        b.getNumeroNotaFiscal(), b.getSerie(), b.getClienteId(), b.getNumeroParcela());

                if (jaExiste) {
                    throw new RuntimeException("Este título já existe no Contas a Receber.");
                }

                Cliente cliente = clienteRepository.findById(b.getClienteId())
                        .orElseThrow(() -> new RuntimeException("Cliente original não encontrado."));

                ContaReceber conta = new ContaReceber();
                conta.setNumeroPedido(b.getNumeroPedido());
                conta.setCliente(cliente);
                conta.setNumeroNotaFiscal(b.getNumeroNotaFiscal());
                conta.setSerie(b.getSerie());
                conta.setNumeroParcela(b.getNumeroParcela());
                conta.setTotalParcelas(b.getTotalParcelas());
                conta.setValorParcela(b.getValorParcela());
                conta.setValorPago(b.getValorPago());
                conta.setInpcAnualAplicado(b.getInpcAnualAplicado());
                conta.setDataVencimento(b.getDataVencimento());
                conta.setDataPagamento(b.getDataPagamento());
                conta.setDataLancamento(b.getDataLancamento());
                conta.setFormaPagamento(b.getFormaPagamento());
                conta.setCartaoBandeira(b.getCartaoBandeira());
                conta.setCartaoFinal(b.getCartaoFinal());
                conta.setCartaoAutorizacao(b.getCartaoAutorizacao());
                conta.setCartaoNsu(b.getCartaoNsu());
                conta.setChavePix(b.getChavePix());
                conta.setStatus(b.getStatus());
                conta.setDataDevolucao(b.getDataDevolucao());
                conta.setMotivoDevolucao(b.getMotivoDevolucao());

                contaReceberRepository.save(conta);

            } else if ("CONTAS_PAGAR".equalsIgnoreCase(item.getModulo())) {
                ContaPagarBackupDTO b = objectMapper.readValue(item.getDadosJson(), ContaPagarBackupDTO.class);

                Fornecedor fornecedor = fornecedorRepository.findById(b.getFornecedorId())
                        .orElseThrow(() -> new RuntimeException("Fornecedor original não encontrado."));

                ContaPagar conta = new ContaPagar();
                conta.setNumeroEntrada(b.getNumeroEntrada());
                conta.setFornecedor(fornecedor);
                conta.setNumeroNotaFiscal(b.getNumeroNotaFiscal());
                conta.setSerie(b.getSerie());
                conta.setNumeroParcela(b.getNumeroParcela());
                conta.setTotalParcelas(b.getTotalParcelas());
                conta.setValorParcela(b.getValorParcela());
                conta.setValorPago(b.getValorPago());
                conta.setInpcAnualAplicado(b.getInpcAnualAplicado());
                conta.setDataVencimento(b.getDataVencimento());
                conta.setDataPagamento(b.getDataPagamento());
                conta.setDataLancamento(b.getDataLancamento());
                conta.setFormaPagamento(b.getFormaPagamento());
                conta.setStatus(b.getStatus());
                conta.setDataCancelamento(b.getDataCancelamento());
                conta.setMotivoCancelamento(b.getMotivoCancelamento());

                contasPagarRepository.save(conta);

            } else if ("ENTRADA".equalsIgnoreCase(item.getModulo())) {
                EntradaBackupDTO b = objectMapper.readValue(item.getDadosJson(), EntradaBackupDTO.class);

                if (entradaRepository.existsByNumeroNotaAndSerieAndFornecedorIdAndStatusNot(
                        b.getNumeroNota(), b.getSerie(), b.getFornecedorId(), 2)) {
                    throw new RuntimeException("Já existe uma nota ativa com este número e série para este fornecedor.");
                }

                Fornecedor fornecedor = fornecedorRepository.findById(b.getFornecedorId())
                        .orElseThrow(() -> new RuntimeException("Fornecedor original não encontrado."));

                Entrada entrada = new Entrada();
                entrada.setNumeroNota(b.getNumeroNota());
                entrada.setSerie(b.getSerie());
                entrada.setChaveAcesso(b.getChaveAcesso());
                entrada.setDataRecebimento(b.getDataRecebimento());
                entrada.setStatus(b.getStatus());
                entrada.setFornecedor(fornecedor);

                List<EntradaProdutos> itensRestaurados = new ArrayList<>();
                if (b.getItens() != null) {
                    for (EntradaBackupDTO.ItemBackupDTO iDto : b.getItens()) {
                        Produto prod = produtoRepository.findById(iDto.getProdutoId())
                                .orElseThrow(() -> new RuntimeException("Produto ID " + iDto.getProdutoId() + " não encontrado."));

                        EntradaProdutos ep = new EntradaProdutos();
                        ep.setEntrada(entrada);
                        ep.setProduto(prod);
                        ep.setQuantidade(iDto.getQuantidade());
                        ep.setPrecoCusto(iDto.getPrecoCusto());
                        ep.setPrecoVenda(iDto.getPrecoVenda());
                        itensRestaurados.add(ep);
                    }
                }
                entrada.setItens(itensRestaurados);
                entradaRepository.save(entrada);

            } else if ("SAIDA".equalsIgnoreCase(item.getModulo())) {
                SaidaBackupDTO b = objectMapper.readValue(item.getDadosJson(), SaidaBackupDTO.class);

                if (!carrinhoRepository.findByNumeroPedidoOrderByIdAsc(b.getNumeroPedido()).isEmpty()) {
                    throw new RuntimeException("Já existe um pedido ativo com o número " + b.getNumeroPedido());
                }

                Cliente cliente = clienteRepository.findById(b.getClienteId())
                        .orElseThrow(() -> new RuntimeException("Cliente original não encontrado."));

                Carrinho primeiroSalvo = null;
                if (b.getLinhas() != null) {
                    for (SaidaBackupDTO.LinhaCarrinhoBackupDTO lDto : b.getLinhas()) {
                        Produto prod = produtoRepository.findById(lDto.getProdutoId())
                                .orElseThrow(() -> new RuntimeException("Produto ID " + lDto.getProdutoId() + " não encontrado."));

                        Carrinho c = new Carrinho();
                        c.setNumeroPedido(b.getNumeroPedido());
                        c.setCliente(cliente);
                        c.setProduto(prod);
                        c.setNumeroNotaFiscal(lDto.getNumeroNotaFiscal());
                        c.setSerie(lDto.getSerie());
                        c.setQuantidade(lDto.getQuantidade());
                        c.setPrecoPraticado(lDto.getPrecoPraticado());
                        c.setStatus(lDto.getStatus());
                        c.setDataCriacao(lDto.getDataCriacao());

                        Carrinho salvo = carrinhoRepository.save(c);
                        if (primeiroSalvo == null) {
                            primeiroSalvo = salvo;
                        }
                    }
                }

                if (b.getImpostos() != null && primeiroSalvo != null) {
                    SaidaBackupDTO.ImpostosSaidaBackupDTO impDto = b.getImpostos();
                    CarrinhoImpostos imp = new CarrinhoImpostos();
                    imp.setCarrinho(primeiroSalvo);
                    imp.setBaseCalculoIcms(impDto.getBaseCalculoIcms());
                    imp.setValorIcms(impDto.getValorIcms());
                    imp.setBaseCalculoIcmsSt(impDto.getBaseCalculoIcmsSt());
                    imp.setValorIcmsSt(impDto.getValorIcmsSt());
                    imp.setValorTotalProdutos(impDto.getValorTotalProdutos());
                    imp.setValorFrete(impDto.getValorFrete());
                    imp.setValorSeguro(impDto.getValorSeguro());
                    imp.setValorDesconto(impDto.getValorDesconto());
                    imp.setOutrasDespesasAcessorias(impDto.getOutrasDespesasAcessorias());
                    imp.setValorIpi(impDto.getValorIpi());
                    imp.setValorTotalNota(impDto.getValorTotalNota());
                    carrinhoImpostosRepository.save(imp);
                }
            }

            lixeiraRepository.delete(item);

        } catch (RuntimeException re) {
            throw re;
        } catch (Exception e) {
            throw new RuntimeException("Erro ao restaurar registro: " + e.getMessage());
        }
    }

    @Transactional
    public void excluirDefinitivamente(Long id) {
        LixeiraGeral item = lixeiraRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Registro não encontrado na lixeira."));
        lixeiraRepository.delete(item);
    }

    @Transactional
    public void arquivarContaPagar(ContaPagar conta) {
        try {
            ContaPagarBackupDTO backup = new ContaPagarBackupDTO();
            backup.setNumeroEntrada(conta.getNumeroEntrada());
            backup.setFornecedorId(conta.getFornecedor().getId());
            backup.setNumeroNotaFiscal(conta.getNumeroNotaFiscal());
            backup.setSerie(conta.getSerie());
            backup.setNumeroParcela(conta.getNumeroParcela());
            backup.setTotalParcelas(conta.getTotalParcelas());
            backup.setValorParcela(conta.getValorParcela());
            backup.setValorPago(conta.getValorPago());
            backup.setInpcAnualAplicado(conta.getInpcAnualAplicado());
            backup.setDataVencimento(conta.getDataVencimento());
            backup.setDataPagamento(conta.getDataPagamento());
            backup.setDataLancamento(conta.getDataLancamento());
            backup.setFormaPagamento(conta.getFormaPagamento());
            backup.setStatus(conta.getStatus());
            backup.setDataCancelamento(conta.getDataCancelamento());
            backup.setMotivoCancelamento(conta.getMotivoCancelamento());

            String nomeFornecedor = (conta.getFornecedor() != null && conta.getFornecedor().getCadastroBase() != null)
                    ? conta.getFornecedor().getCadastroBase().getNome()
                    : "Fornecedor ID " + conta.getFornecedor().getId();

            LixeiraGeral registro = new LixeiraGeral();
            registro.setModulo("CONTAS_PAGAR");
            registro.setIdOriginal(conta.getId());
            registro.setTituloResumo(
                "NF " + conta.getNumeroNotaFiscal() + " / " + conta.getSerie() +
                " (Parc. " + conta.getNumeroParcela() + "/" + conta.getTotalParcelas() + ")"
            );
            registro.setSubtituloResumo(nomeFornecedor);
            registro.setValorTotal(conta.getValorParcela());
            registro.setDadosJson(objectMapper.writeValueAsString(backup));
            registro.setDataExclusao(LocalDateTime.now());

            lixeiraRepository.save(registro);
        } catch (Exception e) {
            throw new RuntimeException("Erro ao arquivar Conta a Pagar na lixeira: " + e.getMessage());
        }
    }
    
    public List<LixeiraGeral> listarPorPeriodo(LocalDate inicio, LocalDate fim) {
        return lixeiraRepository.findByDataExclusaoBetweenOrderByDataExclusaoDesc(
                inicio.atStartOfDay(), 
                fim.atTime(23, 59, 59)
        );
    }
    
    @Transactional
    public void arquivarSaida(String numeroPedido, List<Carrinho> linhasPedido, CarrinhoImpostos impostos) {
        try {
            Carrinho primeiraLinha = linhasPedido.get(0);

            SaidaBackupDTO backup = new SaidaBackupDTO();
            backup.setNumeroPedido(numeroPedido);
            backup.setClienteId(primeiraLinha.getCliente().getId());

            List<SaidaBackupDTO.LinhaCarrinhoBackupDTO> linhasDto = new ArrayList<>();
            BigDecimal totalCalculado = BigDecimal.ZERO;
            Integer nfPrincipal = null;
            String seriePrincipal = primeiraLinha.getSerie();

            for (Carrinho c : linhasPedido) {
                SaidaBackupDTO.LinhaCarrinhoBackupDTO lDto = new SaidaBackupDTO.LinhaCarrinhoBackupDTO();
                lDto.setNumeroNotaFiscal(c.getNumeroNotaFiscal());
                lDto.setSerie(c.getSerie());
                lDto.setProdutoId(c.getProduto().getId());
                lDto.setQuantidade(c.getQuantidade());
                lDto.setPrecoPraticado(c.getPrecoPraticado());
                lDto.setStatus(c.getStatus());
                lDto.setDataCriacao(c.getDataCriacao());
                linhasDto.add(lDto);

                if (c.getNumeroNotaFiscal() != null && nfPrincipal == null) {
                    nfPrincipal = c.getNumeroNotaFiscal();
                    seriePrincipal = c.getSerie();
                }
                if (Integer.valueOf(1).equals(c.getStatus())) {
                    totalCalculado = totalCalculado.add(c.getQuantidade().multiply(c.getPrecoPraticado()));
                }
            }
            backup.setLinhas(linhasDto);

            if (impostos != null) {
                SaidaBackupDTO.ImpostosSaidaBackupDTO impDto = new SaidaBackupDTO.ImpostosSaidaBackupDTO();
                impDto.setBaseCalculoIcms(impostos.getBaseCalculoIcms());
                impDto.setValorIcms(impostos.getValorIcms());
                impDto.setBaseCalculoIcmsSt(impostos.getBaseCalculoIcmsSt());
                impDto.setValorIcmsSt(impostos.getValorIcmsSt());
                impDto.setValorTotalProdutos(impostos.getValorTotalProdutos());
                impDto.setValorFrete(impostos.getValorFrete());
                impDto.setValorSeguro(impostos.getValorSeguro());
                impDto.setValorDesconto(impostos.getValorDesconto());
                impDto.setOutrasDespesasAcessorias(impostos.getOutrasDespesasAcessorias());
                impDto.setValorIpi(impostos.getValorIpi());
                impDto.setValorTotalNota(impostos.getValorTotalNota());
                backup.setImpostos(impDto);
            }

            String nomeCliente = (primeiraLinha.getCliente() != null && primeiraLinha.getCliente().getCadastroBase() != null)
                    ? primeiraLinha.getCliente().getCadastroBase().getNome()
                    : "Cliente ID " + primeiraLinha.getCliente().getId();

            String titulo = "Pedido " + numeroPedido;
            if (nfPrincipal != null) {
                titulo += " (NF " + nfPrincipal + " / " + seriePrincipal + ")";
            }

            BigDecimal valorFinal = (impostos != null && impostos.getValorTotalNota() != null)
                    ? impostos.getValorTotalNota()
                    : totalCalculado;

            LixeiraGeral registro = new LixeiraGeral();
            registro.setModulo("SAIDA");
            registro.setIdOriginal(primeiraLinha.getId());
            registro.setTituloResumo(titulo);
            registro.setSubtituloResumo(nomeCliente);
            registro.setValorTotal(valorFinal);
            registro.setDadosJson(objectMapper.writeValueAsString(backup));
            registro.setDataExclusao(LocalDateTime.now());

            lixeiraRepository.save(registro);
        } catch (Exception e) {
            throw new RuntimeException("Erro ao arquivar Saída/Pedido na lixeira: " + e.getMessage());
        }
    }
    
    
}

     
   
    