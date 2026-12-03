package br.com.hibrido.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import br.com.hibrido.model.CadastroBase;
import br.com.hibrido.model.Cliente;
import br.com.hibrido.repository.CadastroBaseRepository;
import br.com.hibrido.repository.ClienteRepository;

@Service
public class ClienteService {

    @Autowired
    private ClienteRepository clienteRepository;

    @Autowired
    private CadastroBaseRepository cadastroBaseRepository;

    public List<Cliente> listarTodos() {
        return clienteRepository.findAll();
    }

    @Transactional
    public Cliente salvar(Cliente cliente) {
        if (cliente.getCadastroBase() == null || cliente.getCadastroBase().getDocumento() == null) {
            throw new IllegalArgumentException("Os dados básicos e o CPF/CNPJ são obrigatórios.");
        }

        String docLimpo = cliente.getCadastroBase().getDocumento().replaceAll("\\D", "");

        // Se for um NOVO cliente (id == null), verifica se já existe cliente com esse CPF/CNPJ
        if (cliente.getId() == null && clienteRepository.existsByCadastroBaseDocumento(docLimpo)) {
            throw new IllegalArgumentException("Já existe um cliente cadastrado com este CPF/CNPJ!");
        }

        // Sincroniza (reaproveita ou cria) o CadastroBase sem dar erro de Duplicate Entry
        CadastroBase baseSincronizada = sincronizarCadastroBase(cliente.getCadastroBase(), docLimpo);
        cliente.setCadastroBase(baseSincronizada);

        return clienteRepository.save(cliente);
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

    @Transactional
    public void deletar(Long id) {
        if (!clienteRepository.existsById(id)) {
            throw new RuntimeException("Cliente não encontrado com o ID: " + id);
        }
        clienteRepository.deleteById(id);
    }

    @Transactional
    public void excluir(Long id) {
        deletar(id);
    }

    public Cliente buscarPorId(Long id) {
        return clienteRepository.findById(id).orElse(null);
    }
}
