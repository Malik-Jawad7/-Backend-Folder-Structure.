const ImageKit = require("imagekit");

const imagekit = new ImageKit({
  publicKey: "public_SzbUYvxuBpLiFT30z2uZoGoS5ik=",
  privateKey: "private_N8l1fMURcYK1wcoqNMWAVg5mFBY=",
  urlEndpoint: "https://ik.imagekit.io/your_actual_endpoint"
});

async function uploadFile(fileBuffer, fileName) {
  try {
    const result = await imagekit.upload({
      file: fileBuffer,
      fileName: fileName
    });

    return result;
  } catch (error) {
    console.error("Upload error:", error);
    throw error;
  }
}

module.exports = uploadFile;