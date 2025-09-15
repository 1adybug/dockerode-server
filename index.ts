import Dockerode from "dockerode"

const docker = new Dockerode()

docker.listContainers({ all: true }, (error, containers) => {
    if (error) {
        console.error(error)
    }
    console.log(containers)
})
