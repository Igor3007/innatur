'use strict';
import path from "node:path";
import {NodeSSH} from "node-ssh";

const ssh = new NodeSSH();

// node scripts/deploy.js --assets — загрузить только стили и JS
const ASSETS_ONLY = process.argv.includes('--assets');
const ASSET_DIRS = ['styles', 'js'];

const {
    HOST,
    PORT,
    USER,
    PASSWORD,
    PRIVATE_KEY_PATH,
    PASSPHRASE,
    REMOTE_ROOT,
    LOCAL_ROOT
} = process.env;

function getConnectConfig() {
    const config = {
        host: HOST,
        port: PORT ? Number(PORT) : 22,
        username: USER,
    };

    if (PRIVATE_KEY_PATH) {
        // Авторизация по ключу
        config.privateKeyPath = PRIVATE_KEY_PATH;
        if (PASSPHRASE) config.passphrase = PASSPHRASE;
    } else {
        // Авторизация по паролю
        config.password = PASSWORD;
    }

    return config;
}

async function transferFolder() {
    try {
        await ssh.connect(getConnectConfig());

        console.log('Connected to server');

        if (ASSETS_ONLY) {
            // Только стили и JS
            for (const dir of ASSET_DIRS) {
                await uploadDir(path.join(LOCAL_ROOT, dir), path.posix.join(REMOTE_ROOT, dir));
            }
        } else {
            // Вся папка целиком
            await uploadDir(LOCAL_ROOT, REMOTE_ROOT);
        }

        console.log('Folder transferred successfully');
    } catch (err) {
        console.error('Error:', err);
        process.exitCode = 1;
    } finally {
        ssh.dispose();
    }
}

async function uploadDir(localDir, remoteDir) {
    const ok = await ssh.putDirectory(localDir, remoteDir, {
        recursive: true,
        concurrency: 10,
        tick: (localPath, remotePath, error) => {
            if (error) {
                console.error(`Failed to transfer ${localPath}: ${error}`);
            } else {
                console.log(`Transferred ${localPath} to ${remotePath}`);
            }
        },
    });

    if (!ok) throw new Error(`Some files in ${localDir} were not transferred`);
}

transferFolder();
