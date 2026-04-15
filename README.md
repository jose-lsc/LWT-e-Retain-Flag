O recurso Last Will e Testament é um recurso do mqtt que permite o broker informar outros dispositivos quando um cliente se desconecta automaticamente, quando um cliente conecta ao broker ele pode registrar uma "Mensagem de despedida" que será enviada em um tópico específico.

Retain flag é um valor boleano do broker que quando esta "True" ele guarda a última mensagem conhecida em um tópico específico

Quando usar cada um ?

Retain flag: Quando a mensagem é importante para o sistema e precisa se manter, por exemplo, um dispositivo de se conecta ao broker ele ira dizer que se status está ativo, quando ele se desconecta é possível manter o status dele "desconectado", assim quando um outro cliente acessar o broker é possível ver o status do outro cliente que permaneceu como "desconectado"

Last Will and Testamente (LWT): Quando um ou mais cliente conectados ao broker são de extrema importância, por exemplo, imagine em um hospital, caso algum sensor que esteja monitorando o paciente cair é extremamente importante avisar o sistema de sua queda, assim o controle se conexão se torna muito mais seguro.

Impactos no sistema Iot Real:
O retain flag impacta na agilidade do sistema e na consistência dos dados pois se bem configurado não permite que haja "buracos" de informações. também é bom para economia de energia, pois alguns dispositivos podem mandar mensagens como "status" apenas uma vez a cada atualização.
já o LWT é ótimo para controle, pois com ele é possível detectar falhas em sensores ou até mesmo se determinado cliente se desconectar é possível tomar determinadas medidas de segurança.

