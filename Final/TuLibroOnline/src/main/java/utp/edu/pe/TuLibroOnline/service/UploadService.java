package utp.edu.pe.TuLibroOnline.service;

import org.springframework.web.multipart.MultipartFile;
import java.io.IOException;

public interface UploadService {
    String saveImage(MultipartFile file) throws IOException;
    void deleteImage(String filename);
}