package utp.edu.pe.TuLibroOnline.serviceimpl;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import utp.edu.pe.TuLibroOnline.service.UploadService;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.UUID;

@Service
public class UploadServiceImpl implements UploadService {

    private final String UPLOAD_DIR = "uploads";

    public UploadServiceImpl() {
        File uploadDir = new File(UPLOAD_DIR);
        if (!uploadDir.exists()) {
            uploadDir.mkdir();
        }
    }

    @Override
    public String saveImage(MultipartFile file) throws IOException {
        if (file.isEmpty()) {
            return null;
        }
        // Genera un nombre de archivo único para evitar colisiones
        String uniqueFilename = UUID.randomUUID().toString() + "_" + file.getOriginalFilename();
        Path filePath = Paths.get(UPLOAD_DIR, uniqueFilename);
        Files.copy(file.getInputStream(), filePath);
        return uniqueFilename;
    }

    @Override
    public void deleteImage(String filename) {
        if (filename == null || filename.isEmpty()) {
            return;
        }
        try {
            Path filePath = Paths.get(UPLOAD_DIR, filename);
            Files.deleteIfExists(filePath);
        } catch (IOException e) {
            System.err.println("Error al eliminar la imagen: " + filename + " - " + e.getMessage());
        }
    }
}
