package br.com.hibrido.repository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import br.com.hibrido.model.ImagemIntroducao;

public interface ImagemIntroducaoRepository extends JpaRepository<ImagemIntroducao, Long> {

    List<ImagemIntroducao> findAllByOrderByDataCadastroDesc();
}