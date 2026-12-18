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
		if (cliente.getCadastroBase() == null || cliente.getCadastroBase().getNome() == null
				|| cliente.getCadastroBase().getNome().isBlank()) {
			throw new IllegalArgumentException("Os dados básicos e o Nome/Razão Social são obrigatórios.");
		}

		boolean isExterior = "EX".equalsIgnoreCase(cliente.getCadastroBase().getUf());
		String docLimpo = normalizarDocumento(cliente.getCadastroBase().getDocumento(), isExterior);

		if (!isExterior && docLimpo == null) {
			throw new IllegalArgumentException("O CPF/CNPJ é obrigatório para cadastros no Brasil.");
		}

		// Se for um NOVO cliente (id == null) e houver documento, verifica duplicidade
		if (cliente.getId() == null && docLimpo != null && clienteRepository.existsByCadastroBaseDocumento(docLimpo)) {
			throw new IllegalArgumentException("Já existe um cliente cadastrado com este documento!");
		}

		// Na edição, reaproveita o CadastroBase já vinculado ao cliente se não houver
		// documento
		CadastroBase baseAtual = (cliente.getId() != null)
				? clienteRepository.findById(cliente.getId()).map(Cliente::getCadastroBase).orElse(null)
				: null;

		CadastroBase baseSincronizada = sincronizarCadastroBase(cliente.getCadastroBase(), baseAtual, docLimpo,
				isExterior);
		cliente.setCadastroBase(baseSincronizada);

		return clienteRepository.save(cliente);
	}

	private String normalizarDocumento(String doc, boolean isExterior) {
		if (doc == null || doc.isBlank())
			return null;
		if (isExterior)
			return doc.trim().toUpperCase();
		String limpo = doc.replaceAll("\\D", "");
		return limpo.isEmpty() ? null : limpo;
	}

	private CadastroBase sincronizarCadastroBase(CadastroBase dadosTela, CadastroBase baseAtual, String docLimpo,
			boolean isExterior) {
		CadastroBase base = (docLimpo != null)
				? cadastroBaseRepository.findByDocumento(docLimpo)
						.orElse(baseAtual != null ? baseAtual : new CadastroBase())
				: (baseAtual != null ? baseAtual : new CadastroBase());

		base.setNome(dadosTela.getNome().trim());
		base.setDocumento(docLimpo);
		if (isExterior) {
			base.setTipoPessoa("E");
		} else {
			base.setTipoPessoa(docLimpo != null && docLimpo.length() == 11 ? "F" : "J");
		}
		base.setInscricaoEstadual(dadosTela.getInscricaoEstadual());
		base.setEmail(dadosTela.getEmail());
		base.setTelefone(dadosTela.getTelefone());
		if (dadosTela.getCep() != null && !dadosTela.getCep().isBlank()) {
			base.setCep(
					isExterior ? dadosTela.getCep().trim().toUpperCase() : dadosTela.getCep().replaceAll("\\D", ""));
		} else {
			base.setCep(null);
		}
		base.setLogradouro(dadosTela.getLogradouro());
		base.setNumero(dadosTela.getNumero());
		base.setComplemento(dadosTela.getComplemento());
		base.setBairro(dadosTela.getBairro());
		base.setCidade(dadosTela.getCidade());
		base.setUf(dadosTela.getUf() != null ? dadosTela.getUf().toUpperCase().trim() : null);

		return cadastroBaseRepository.save(base);

	}

}