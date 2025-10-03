const AWS = require("aws-sdk");
const s3 = new AWS.S3();

exports.handler = async (event) => {
  const body = JSON.parse(event.body);

  const params = {
    Bucket: "agriverse-logs", // Ganti dengan nama bucket kamu
    Key: `log-${Date.now()}.json`,
    Body: JSON.stringify(body),
    ContentType: "application/json",
  };

  try {
    await s3.putObject(params).promise();
    return {
      statusCode: 200,
      body: JSON.stringify({ message: "Log berhasil disimpan!" }),
    };
  } catch (err) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: err.message }),
    };
  }
};
