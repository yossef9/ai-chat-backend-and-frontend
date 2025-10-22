
from src.models.document import Document, FileType

class DocumentService:

    
    @staticmethod
    def get_filetype_from_filename(filename: str) -> FileType:
        ext = filename.lower()
        if ext.endswith(".pdf"):
            return FileType.PDF
        elif ext.endswith(".docx") or ext.endswith(".doc"):
            return FileType.DOCX
        elif ext.endswith(".html") or ext.endswith(".htm"):
            return FileType.HTML
        elif ext.endswith(".txt"):
            return FileType.TXT
        else:
            return FileType.OTHER


document_service = DocumentService()








