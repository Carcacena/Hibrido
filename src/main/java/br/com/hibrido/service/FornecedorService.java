package br.com.hibrido.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import br.com.hibrido.model.CadastroBase;
import br.com.hibrido.model.Fornecedor;
import br.com.hibrido.repository.CadastroBaseRepository;
import br.com.hibrido.repository.FornecedorRepository;

@Service
public class FornecedorService {

    @Autowired
    private FornecedorRepository fornecedorRepository;

    @Autowired
    private CadastroBaseRepository cadastroBaseRepository;

    public List<Fornecedor> listarTodos() {
        return fornecedorRepository.findAll();
    }

    public Fornecedor buscarPorId(Long id) {
        return fornecedorRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Fornecedor não encontrado com o ID: " + id));
    }

    @Transactional
    public Fornecedor salvar(Fornecedor fornecedor) {
        validarCamposObrigatorios(fornecedor);

        String docLimpo = fornecedor.getCadastroBase().getDocumento().replaceAll("\\D", "");
        if (fornecedorRepository.existsByCadastroBase_Documento(docLimpo)) {
            throw new IllegalArgumentException("Já existe um fornecedor cadastrado com este CPF/CNPJ.");
        }

        CadastroBase base = sincronizarCadastroBase(fornecedor.getCadastroBase(), docLimpo);
        fornecedor.setCadastroBase(base);

        return fornecedorRepository.save(fornecedor);
    }

    @Transactional
    public Fornecedor atualizar(Long id, Fornecedor atualizado) {
        validarCamposObrigatorios(atualizado);

        Fornecedor existente = buscarPorId(id);
        String docLimpo = atualizado.getCadastroBase().getDocumento().replaceAll("\\D", "");

        if (fornecedorRepository.existsByCadastroBase_DocumentoAndIdNot(docLimpo, id)) {
            throw new IllegalArgumentException("Este CPF/CNPJ já pertence a outro fornecedor.");
        }

        CadastroBase base = sincronizarCadastroBase(atualizado.getCadastroBase(), docLimpo);
        existente.setCadastroBase(base);

        return fornecedorRepository.save(existente);
    }

    @Transactional
    public void deletar(Long id) {
        if (!fornecedorRepository.existsById(id)) {
            throw new IllegalArgumentException("Fornecedor não encontrado com o ID: " + id);
        }
        fornecedorRepository.deleteById(id);
    }

    private CadastroBase sincronizarCadastroBase(CadastroBase dadosTela, String docLimpo) {
        CadastroBase base = cadastroBaseRepository.findByDocumento(docLimpo)
                .orElse(new CadastroBase());

        base.setNome(dadosTela.getNome().trim());
        base.setDocumento(docLimpo);
        base.setTipoPessoa(docLimpo.length() == 11 ? "F" : "J");
        base.setInscricaoEstadual(dadosTela.getInscricaoEstadual());
        base.setEmail(dadosTela.getEmail());
        base.setTelefone(dadosTela.getTelefone());
        base.setCep(dadosTela.getCep() != null ? dadosTela.getCep().replaceAll("\\D", "") : null);
        base.setLogradouro(dadosTela.getLogradouro());
        base.setNumero(dadosTela.getNumero());
        base.setComplemento(dadosTela.getComplemento());
        base.setBairro(dadosTela.getBairro());
        base.setCidade(dadosTela.getCidade());
        base.setUf(dadosTela.getUf() != null ? dadosTela.getUf().toUpperCase().trim() : null);

        return cadastroBaseRepository.save(base);
    }

    private void validarCamposObrigatorios(Fornecedor f) {
        if (f.getCadastroBase() == null) {
            throw new IllegalArgumentException("Os dados cadastrais do fornecedor são obrigatórios.");
        }
        if (f.getCadastroBase().getNome() == null || f.getCadastroBase().getNome().isBlank()) {
            throw new IllegalArgumentException("O Nome / Razão Social do fornecedor é obrigatório.");
        }
        if (f.getCadastroBase().getDocumento() == null || f.getCadastroBase().getDocumento().isBlank()) {
            throw new IllegalArgumentException("O CPF / CNPJ do fornecedor é obrigatório.");
        }
    }
}
