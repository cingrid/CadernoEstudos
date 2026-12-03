-- Imagem de capa (endereço no Vercel Blob), usada como miniatura nas listas e nos cartões.
ALTER TABLE publicacao ADD COLUMN capa VARCHAR(1000);
ALTER TABLE curso ADD COLUMN capa VARCHAR(1000);
