package br.com.hibrido.service;

import java.math.BigDecimal;
import java.util.List;
import java.util.Set;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import br.com.hibrido.model.OrigemSistema;
import br.com.hibrido.repository.OrigemSistemaRepository;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class OrigemSistemaService {

    private final OrigemSistemaRepository repository;

    private static final Set<String> ESTADOS_SUL_SUDESTE_EXCETO_ES = Set.of("PR", "SC", "RS", "SP", "RJ", "MG");

    public List<OrigemSistema> listarTodas() {
        return repository.findAll();
    }

    public OrigemSistema buscarOrigemPrincipal() {
        return repository.findFirstByOrigemSistemaTrue()
                .orElseThrow(() -> new IllegalArgumentException("Nenhuma unidade definida como Origem do Sistema."));
    }

    public String obterUfOrigem() {
        return buscarOrigemPrincipal().getUf().toUpperCase();
    }

    /**
     * Calcula a alíquota padrão de ICMS cruzando a UF onde o sistema está instalado
     * com a UF do Fornecedor (Entrada) ou Cliente (Saída).
     */
    public BigDecimal calcularAliquotaPorUf(String ufTerceiro) {
     
        String ufLocal = obterUfOrigem();
        String ufDestinoOuOrigem = ufTerceiro != null ? ufTerceiro.trim().toUpperCase() : ufLocal;

        if ("EX".equals(ufLocal) || "EX".equals(ufDestinoOuOrigem)) {
            return BigDecimal.ZERO;
        }
      
        
        
        // 1. Operação Interna (Mesmo Estado: ex PR -> PR)
        if (ufLocal.equals(ufDestinoOuOrigem)) {
            return switch (ufLocal) {
                case "PR" -> new BigDecimal("19.50");
                case "SP" -> new BigDecimal("18.00");
                case "RJ" -> new BigDecimal("20.00");
                case "MG" -> new BigDecimal("18.00");
                case "SC" -> new BigDecimal("17.00");
                case "RS" -> new BigDecimal("17.00");
                default   -> new BigDecimal("18.00");
            };
        }

        // 2. Operação Interestadual (Estados diferentes: ex RJ -> PR ou PR -> SP)
        if (ESTADOS_SUL_SUDESTE_EXCETO_ES.contains(ufLocal)
                && ESTADOS_SUL_SUDESTE_EXCETO_ES.contains(ufDestinoOuOrigem)) {
            return new BigDecimal("12.00");
        }

        return new BigDecimal("7.00");
    }

    @Transactional
    public OrigemSistema salvar(OrigemSistema dados) {
        validarObrigatorios(dados);

        String ufLimpa = dados.getUf().trim().toUpperCase();
        boolean isExterior = "EX".equals(ufLimpa);
        String docLimpo = normalizarDocumento(dados.getCnpj(), isExterior);

        if (docLimpo != null && repository.existsByCnpj(docLimpo)) {
            throw new IllegalArgumentException("Já existe uma unidade cadastrada com este documento.");
        }

        if (Boolean.TRUE.equals(dados.getOrigemSistema())) {
            desmarcarOrigemAnterior(null);
        }

        dados.setCnpj(docLimpo);
        dados.setUf(ufLimpa);
        dados.setCep(normalizarCep(dados.getCep(), isExterior));
        dados.setPais(dados.getPais() != null && !dados.getPais().isBlank()
                ? dados.getPais().trim().toUpperCase() : (isExterior ? "EXTERIOR" : "BRASIL"));
        dados.setCodigoMoeda(dados.getCodigoMoeda() != null && !dados.getCodigoMoeda().isBlank()
                ? dados.getCodigoMoeda().trim().toUpperCase() : "BRL");
        dados.setLocaleMoeda(dados.getLocaleMoeda() != null && !dados.getLocaleMoeda().isBlank()
                ? dados.getLocaleMoeda().trim() : "pt-BR");

        return repository.save(dados);
    }
    @Transactional
    public OrigemSistema atualizar(Long id, OrigemSistema dados) {
        validarObrigatorios(dados);

        OrigemSistema existente = repository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Unidade não encontrada com o ID: " + id));

        String ufLimpa = dados.getUf().trim().toUpperCase();
        boolean isExterior = "EX".equals(ufLimpa);
        String cnpjLimpo = normalizarDocumento(dados.getCnpj(), isExterior);

        if (cnpjLimpo != null) {
            OrigemSistema outro = repository.findByCnpj(cnpjLimpo);
            if (outro != null && !outro.getId().equals(id)) {
                throw new IllegalArgumentException("Este documento já pertence a outra unidade.");
            }
        }

        if (Boolean.TRUE.equals(dados.getOrigemSistema())) {
            desmarcarOrigemAnterior(id);
        }

        existente.setNome(dados.getNome().trim());
        existente.setCnpj(cnpjLimpo);
        existente.setInscricaoEstadual(dados.getInscricaoEstadual());
        existente.setEmail(dados.getEmail());
        existente.setTelefone(dados.getTelefone());
        existente.setCep(normalizarCep(dados.getCep(), isExterior));
        existente.setLogradouro(dados.getLogradouro());
        existente.setNumero(dados.getNumero());
        existente.setComplemento(dados.getComplemento());
        existente.setBairro(dados.getBairro());
        existente.setCidade(dados.getCidade());
        existente.setUf(ufLimpa);
        existente.setPais(dados.getPais() != null && !dados.getPais().isBlank()
                ? dados.getPais().trim().toUpperCase() : (isExterior ? "EXTERIOR" : "BRASIL"));
      
        existente.setCodigoMoeda(dados.getCodigoMoeda() != null && !dados.getCodigoMoeda().isBlank()
                ? dados.getCodigoMoeda().trim().toUpperCase() : "BRL");
        existente.setLocaleMoeda(dados.getLocaleMoeda() != null && !dados.getLocaleMoeda().isBlank()
                ? dados.getLocaleMoeda().trim() : "pt-BR");
        
        existente.setNotafiscal(dados.getNotafiscal());
        existente.setSerie(dados.getSerie() != null && !dados.getSerie().isBlank() ? dados.getSerie() : "1");
        existente.setUnidadeAtiva(dados.getUnidadeAtiva() != null ? dados.getUnidadeAtiva() : true);
        existente.setOrigemSistema(dados.getOrigemSistema() != null ? dados.getOrigemSistema() : false);

        return repository.save(existente);
    }

    @Transactional
    public void deletar(Long id) {
        OrigemSistema unidade = repository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Unidade/Origem não encontrada."));

        // 🔒 TRAVA 1: Nunca permite excluir se houver apenas 1 Origem cadastrada no sistema
        if (repository.count() <= 1) {
            throw new IllegalArgumentException(
                    "Operação bloqueada: O sistema precisa manter pelo menos uma Origem cadastrada."
            );
        }

        // 🔒 TRAVA 2: Nunca permite excluir a Origem Principal ativa
        if (Boolean.TRUE.equals(unidade.getOrigemSistema())) {
            throw new IllegalArgumentException(
                    "Operação bloqueada: Não é possível excluir a Origem Principal do sistema. Cadastre ou defina outra unidade como Principal antes de excluir esta."
            );
        }

        repository.delete(unidade);
    }

    private void desmarcarOrigemAnterior(Long idIgnorar) {
        repository.findAll().forEach(u -> {
            if (Boolean.TRUE.equals(u.getOrigemSistema()) && (idIgnorar == null || !u.getId().equals(idIgnorar))) {
                u.setOrigemSistema(false);
                repository.save(u);
            }
        });
    }
    private void validarObrigatorios(OrigemSistema o) {
        if (o.getNome() == null || o.getNome().isBlank()) {
            throw new IllegalArgumentException("O Nome / Razão Social da unidade é obrigatório.");
        }
        if (o.getUf() == null || o.getUf().trim().length() != 2) {
            throw new IllegalArgumentException("A UF da unidade é obrigatória.");
        }

        boolean isExterior = "EX".equalsIgnoreCase(o.getUf().trim());
        if (!isExterior) {
            String documento = o.getCnpj() == null ? "" : o.getCnpj().replaceAll("\\D", "");
            if (documento.length() != 11 && documento.length() != 14) {
                throw new IllegalArgumentException("Informe um CPF com 11 dígitos ou CNPJ com 14 dígitos.");
            }
        }

        if (o.getNotafiscal() == null || o.getNotafiscal().isBlank()) {
            throw new IllegalArgumentException("O número inicial da Nota Fiscal é obrigatório.");
        }
    }

    private String normalizarDocumento(String doc, boolean isExterior) {
        if (doc == null || doc.isBlank()) return null;
        if (isExterior) return doc.trim().toUpperCase();
        String limpo = doc.replaceAll("\\D", "");
        return limpo.isEmpty() ? null : limpo;
    }

    private String normalizarCep(String cep, boolean isExterior) {
        if (cep == null || cep.isBlank()) return null;
        if (isExterior) return cep.trim().toUpperCase();
        String limpo = cep.replaceAll("\\D", "");
        return limpo.isEmpty() ? null : limpo;
    }
}

   