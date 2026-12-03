package br.com.hibrido.security;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebMvcConfig implements WebMvcConfigurer {

    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        String volume = System.getenv("RAILWAY_VOLUME_MOUNT_PATH");
        String basePath = (volume != null && !volume.isBlank()) ? volume : "target/classes/static";

        if (!basePath.endsWith("/")) {
            basePath += "/";
        }

        registry.addResourceHandler("/imagem_introducao/**")
                .addResourceLocations("file:" + basePath + "imagem_introducao/", "classpath:/static/imagem_introducao/");

        registry.addResourceHandler("/imagem_produto/**")
                .addResourceLocations("file:" + basePath + "imagem_produto/", "classpath:/static/imagem_produto/");
    }
}