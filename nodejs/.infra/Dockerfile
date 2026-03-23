FROM node:22-bookworm
# this is the devcontainer image, not the production / staging image (local development)

RUN apt-get -y update && apt-get -y install git python3-pip python3-venv gnupg software-properties-common curl libnss3 libatk1.0-0 libatk-bridge2.0-0 libcups2 libxcomposite1 libxrandr2 libxdamage1 libxkbcommon0 libpango-1.0-0 libgbm1 libasound2 libcairo2 chromium chromium-sandbox poppler-utils libxtst6 libxss1 libglib2.0-0

# install terraform
RUN curl -fsSL https://apt.releases.hashicorp.com/gpg | gpg --dearmor -o /usr/share/keyrings/hashicorp-archive-keyring.gpg
RUN echo "deb [signed-by=/usr/share/keyrings/hashicorp-archive-keyring.gpg] https://apt.releases.hashicorp.com $(. /etc/os-release && echo \"$VERSION_CODENAME\") main" | tee /etc/apt/sources.list.d/hashicorp.list
RUN apt-get update && apt-get install -y terraform

# install awscli, awslocal and tflocal
RUN python3 -m venv /opt/venv
RUN /opt/venv/bin/pip install --upgrade pip && \
    /opt/venv/bin/pip install awscli awscli-local terraform-local
ENV PATH="/opt/venv/bin:$PATH"

# add vscode user
RUN groupadd --gid 1000 vscode && \
    useradd --uid 1000 --gid 1000 -m -s /bin/bash vscode

RUN mkdir /var/app && chown -R vscode:vscode /var/app
VOLUME /var/app
COPY . /var/app
RUN chown -R vscode:vscode /var/app

USER vscode
EXPOSE 3000
WORKDIR /var/app

CMD ["npm", "run", "dev"]
