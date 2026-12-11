package br.com.hibrido.service;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import br.com.hibrido.dto.EntradaRequestDTO;
import br.com.hibrido.dto.ItemEntradaDTO;
import br.com.hibrido.model.Entrada;
import br.com.hibrido.model.EntradaProdutos;
import br.com.hibrido.model.Fornecedor;
import br.com.hibrido.model.Produto;
import br.com.hibrido.repository.EntradaMovimentoRepository;
import br.com.hibrido.repository.EntradaRepository;
import br.com.hibrido.repository.FornecedorRepository;
import br.com.hibrido.repository.ProdutoRepository;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
@Getter
@Setter
@NoArgsConstructor
@Service
public class EntradaService {

    @Autowired
    private EntradaRepository entradaRepository;

    @Autowired
    private FornecedorRepository fornecedorRepository;

    @Autowired
    private ProdutoRepository produtoRepository;

    @Autowired
    private EntradaMovimentoService entradaMovimentoService;

    @Autowired
    private EntradaMovimentoRepository entradaMovimentoRepository;

    @Autowired
    private LixeiraGeralService lixeiraGeralService;
    
    
    @Transactional
    public Entrada registrarEntrada(EntradaRequestDTO dto) {
        // 1. Localiza o Fornecedor da Nota
        Fornecedor fornecedor = fornecedorRepository.findById(dto.getFornecedorId())
                .orElseThrow(() -> new RuntimeException("Fornecedor não encontrado com o ID: " + dto.getFornecedorId()));

    
        // 🔒 TRAVA CONTRA NOTA FISCAL DUPLICADA (Número + Série + Fornecedor ativos)
        String numeroNotaLimpo = dto.getNumeroNota() != null ? dto.getNumeroNota().trim() : "";
        String serieLimpa = (dto.getSerie() != null && !dto.getSerie().isBlank()) ? dto.getSerie().trim() : "UN";

        if (entradaRepository.existsByNumeroNotaAndSerieAndFornecedorIdAndStatusNot(
                numeroNotaLimpo, serieLimpa, dto.getFornecedorId(), 2)) {
            throw new RuntimeException(
                "Bloqueado: A Nota Fiscal nº " + numeroNotaLimpo + " (Série " + serieLimpa + ") já está lançada para este fornecedor!"
            );
        }

        // 2. Instancia e salva o Cabeçalho PRIMEIRO para gerar o ID no banco
        Entrada entrada = new Entrada();
        entrada.setNumeroNota(numeroNotaLimpo);
        entrada.setSerie(serieLimpa);
        // 2. Instancia e salva o Cabeçalho PRIMEIRO para gerar o ID no banco
        entrada.setChaveAcesso(dto.getChaveAcesso());
        entrada.setDataRecebimento(dto.getDataRecebimento());
        entrada.setFornecedor(fornecedor);
        
        // 🌟 CORREÇÃO CRÍTICA: Salva o cabeçalho imediatamente para ter o ID disponível
        entrada = entradaRepository.saveAndFlush(entrada);

        List<EntradaProdutos> itensDaEntrada = new ArrayList<>();

        // 3. Processa cada item vindo do Postman/Tela
        for (ItemEntradaDTO itemDTO : dto.getItens()) {
            Produto produto = produtoRepository.findById(itemDTO.getProdutoId())
                    .orElseThrow(() -> new RuntimeException("Produto não encontrado com o ID: " + itemDTO.getProdutoId()));

            EntradaProdutos itemEntrada = new EntradaProdutos();
            itemEntrada.setEntrada(entrada);
            itemEntrada.setProduto(produto);
            itemEntrada.setQuantidade(itemDTO.getQuantidade());
            itemEntrada.setPrecoCusto(itemDTO.getPrecoCusto());
            itemEntrada.setPrecoVenda(itemDTO.getPrecoVenda());
            itensDaEntrada.add(itemEntrada);

            produto.setPrecoCusto(itemDTO.getPrecoCusto());
            produto.setPrecoVenda(itemDTO.getPrecoVenda());
            produto.setQteEntrada(itemDTO.getQuantidade());
            produto.setEstoqueAtual(produto.getEstoqueAtual() + itemDTO.getQuantidade());

            produtoRepository.save(produto);
        }
      
        entrada.setItens(itensDaEntrada);

        Entrada entradaSalva = entradaRepository.save(entrada);

        // 📚 Guarda no histórico: STATUS 1 = ENTRADA
        entradaMovimentoService.registrarEntrada(entradaSalva);

        return entradaSalva;
          
    }
    
    @Transactional
    public Entrada devolverNota(String numeroNota) {

        // 1. Localiza a nota
        Entrada entrada = entradaRepository.findByNumeroNota(numeroNota)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Nota Fiscal nº " + numeroNota + " não encontrada."
                        ));

        // 2. Impede estorno duplicado
        if (Integer.valueOf(2).equals(entrada.getStatus())) {
            throw new RuntimeException(
                    "A Nota Fiscal nº " + numeroNota + " já foi devolvida."
            );
        }

        // 3. Percorre os produtos desta entrada
        for (EntradaProdutos item : entrada.getItens()) {

            Produto produto = item.getProduto();
            int quantidade = item.getQuantidade();

            if (produto.getEstoqueAtual() < quantidade) {
                throw new RuntimeException(
                        "Estoque insuficiente para devolver o produto: " + produto.getNome()
                );
            }

            produto.setEstoqueAtual(produto.getEstoqueAtual() - quantidade);
            produtoRepository.save(produto);
        }
        // 4. Marca a nota como devolvida
        entrada.setStatus(2);

        // 5. Preserva a entrada no histórico
        return entradaRepository.save(entrada);
    }
   
    public List<Map<String, Object>> listarNotasAtivasResumo() {
        // 1. Busca os dados cruzados usando o novo método do repository
        List<Object[]> resultados = entradaRepository.findNotasAtivasResumoComValor(1);
        
        // 2. Transforma cada linha do banco no mapa correto pro front-end
        return resultados.stream().map(linha -> {
            Map<String, Object> map = new java.util.HashMap<>();
            
            Long id = (Long) linha[0];
            String numeroNota = (String) linha[1];
            String fornecedorNome = (String) linha[2];
            
            // Trata o valor total com segurança (pode vir BigDecimal, Double, etc.)
            String valorTotalStr = "0.00";
            if (linha[3] != null) {
                valorTotalStr = String.format("%.2f", Double.parseDouble(linha[3].toString()));
            }

            // Dados individuais para o JavaScript do front-end ler
            map.put("id", id); 
            map.put("numeroNota", numeroNota);
            map.put("fornecedorNome", fornecedorNome);
            map.put("valorTotalNota", valorTotalStr);
            
            // Monta o texto amigável que vai aparecer na lista do select da tela!
            String textoExibicao = String.format("Nota ID: %d (NF: %s) - Fornecedor: %s - Total: R$ %s",
                id, numeroNota, fornecedorNome, valorTotalStr
            );
            map.put("label", textoExibicao);
            
            return map;
        }).collect(java.util.stream.Collectors.toList());
    }
   
    // ↩️ METODO CRÍTICO: Executa o estorno da nota e devolve/subtrai o estoque físico
    @org.springframework.transaction.annotation.Transactional
    public Entrada estornarEntrada(Long entradaId) {
        // 1. Busca a entrada pelo ID
        Entrada entrada = entradaRepository.findById(entradaId)
                .orElseThrow(() -> new RuntimeException("Nota de entrada não encontrada com o ID: " + entradaId));

        // 2. Valida se ela já foi estornada antes para evitar duplicidade de estorno
        if (entrada.getStatus() != null && entrada.getStatus() == 2) {
            throw new RuntimeException("Aviso: Esta nota fiscal já foi estornada anteriormente no sistema.");
        }

        // 3. Varre a lista de itens da nota e devolve (subtrai) o estoque físico de cada produto
        if (entrada.getItens() != null) {
            for (br.com.hibrido.model.EntradaProdutos item : entrada.getItens()) {
                br.com.hibrido.model.Produto produto = item.getProduto();
                
                if (produto != null) {
                    // Pega o estoque atual e subtrai a quantidade que havia entrado pela nota
                	int estoqueAtual = produto.getEstoqueAtual();
                	int qtdNota = item.getQuantidade() != null ? item.getQuantidade() : 0;

                	int novoEstoque = estoqueAtual - qtdNota;  
                    // Alerta preventivo se o estoque for ficar negativo (opcional, mas seguro pro balcão)
                    if (novoEstoque < 0) {
                        System.out.println("⚠️ Alerta: Estoque do produto ID " + produto.getId() + " ficou negativo (" + novoEstoque + ") após estorno.");
                    }
                    
                    produto.setEstoqueAtual(novoEstoque);
                    // Como o produtoRepository deve estar injetado no seu service, salvamos o novo saldo
                    produtoRepository.save(produto);
                }
            }
        }

     // 4. Muda o status do cabeçalho da nota para 2 (Estornada)
        entrada.setStatus(2);

        // 5. Salva a nota atualizada
        Entrada entradaEstornada =
                entradaRepository.save(entrada);

        // 6. Registra o movimento de devolução no histórico
        entradaMovimentoService.registrarDevolucao(
                entradaEstornada
        );

        // 7. Retorna para o controller
        return entradaEstornada;
      
    }
    public List<java.util.Map<String, Object>> buscarEntradasPorPeriodo(
            java.time.LocalDate inicio,
            java.time.LocalDate fim) {

        List<br.com.hibrido.dto.EntradaPeriodoDTO> entradasDto =
                entradaRepository.buscarEntradasPorPeriodo(inicio, fim);

        return entradasDto.stream().map(dto -> {

            java.util.Map<String, Object> map =
                    new java.util.HashMap<>();

            map.put("id", dto.getId());
            map.put("status", dto.getStatus());

            String statusTexto =
                    Integer.valueOf(2).equals(dto.getStatus())
                            ? "🔴 Devolvida"
                            : "🟢 Ativa";

            String label = String.format(
                    "Nota: %s | Fornecedor: %s | Dt: %s | Total: R$ %s | %s",
                    dto.getNumeroNota(),
                    dto.getFornecedorNome(),
                    dto.getDataRecebimento() != null
                            ? dto.getDataRecebimento().toString()
                            : "Sem Data",
                    dto.getValorTotal() != null
                            ? dto.getValorTotal().toString()
                            : "0.00",
                    statusTexto
            );

            map.put("label", label);

            return map;

        }).collect(java.util.stream.Collectors.toList());
    }
    
  
 // 🟩 ADICIONADO: Garante que o Hibernate mantenha a conexão aberta para ler a lista de itens sem quebrar!
    @org.springframework.transaction.annotation.Transactional(readOnly = true)
    public Map<String, Object> buscarItensDaEntrada(Long entradaId) {
        
        // 1. Busca a entrada pelo ID
        Entrada entrada = entradaRepository.findById(entradaId)
                .orElseThrow(() -> new RuntimeException("Nota de entrada não encontrada com o ID: " + entradaId));

        Map<String, Object> resultado = new java.util.HashMap<>();
        resultado.put("fornecedor", (entrada.getFornecedor() != null && entrada.getFornecedor().getCadastroBase() != null)
                ? entrada.getFornecedor().getCadastroBase().getNome()
                : "Não informado");
        resultado.put("valorTotal", entrada.getValorTotal()); 
        resultado.put("status", entrada.getStatus());

        // 2. Converte a lista de itens (Essa linha que dava o estouro sem o @Transactional)
        List<Map<String, Object>> itensMap = entrada.getItens().stream().map(item -> {
            Map<String, Object> i = new java.util.HashMap<>();
            i.put("produtoDescricao", item.getProduto() != null ? item.getProduto().getNome() : "Produto Sem Descrição");
            i.put("quantidade", item.getQuantidade());
            i.put("precoCusto", item.getPrecoCusto());
            i.put("total", item.getTotal());
            return i;
        }).collect(java.util.stream.Collectors.toList());

        resultado.put("itens", itensMap);
        return resultado;
    }
    @Transactional
    public void excluirEntradaDevolvida(Long id) {
        Entrada entrada = entradaRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Nota de entrada não encontrada."));

        if (!Integer.valueOf(2).equals(entrada.getStatus())) {
            throw new RuntimeException("Nota ativa (Status 1) não pode ser enviada para a lixeira. Realize a devolução/estorno primeiro.");
        }

        lixeiraGeralService.arquivarEntrada(entrada);
        entradaMovimentoRepository.deleteByEntradaId(id); // limpa histórico de movimento da entrada
        entradaRepository.delete(entrada);
    }
    
}




