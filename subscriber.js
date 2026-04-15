import mqtt from "mqtt";

const options = {

    will: {
        topic: "alertas/desconexao",
        payload: "Subscriber de Temperatura ficou OFFLINE inesperadamente", 
        qos: 1, 
        retain: true
    }

};

const client = mqtt.connect("mqtt://localhost:1883", options);

client.on("connect", () => {
    console.log("SubSensorTemp QoS 0: conectado !");
    client.subscribe("estufa/temp/ambiente", {qos: 0});
});

client.on("message", (topic, msg) => {
    console.log("SubSensorTemp recebeu: ", msg.toString());
});