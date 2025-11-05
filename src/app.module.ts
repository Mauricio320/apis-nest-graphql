import { ApolloServerPluginLandingPageLocalDefault } from '@apollo/server/plugin/landingPage/default';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { GraphQLModule } from '@nestjs/graphql';
import { Request } from 'express';
import { join } from 'path';
import { AuthModule } from './modules/auth/auth.module';
import { DatabaseModule } from './database/database.module';
import { MunicipiosModule } from './modules/municipios/municipios.module';
import { EspeciesModule } from './modules/especies/especies.module';
import { SexoAnimalModule } from './modules/sexo-animal/sexo-animal.module';
import { AnimalesModule } from './modules/animales/animales.module';
import { AlberguesModule } from './modules/albergues/albergues.module';
import { AnimalAlbergueModule } from './modules/animal-albergue/animal-albergue.module';
import { EstadoAnimalModule } from './modules/estado-animal/estado-animal.module';
import { NotificacionesInteresadosModule } from './modules/notificaciones-interesados/notificaciones-interesados.module';
import { SeguimientosAdopcionModule } from './modules/seguimientos-adopcion/seguimientos-adopcion.module';
import { SeguimientosImagenesModule } from './modules/seguimientos-imagenes/seguimientos-imagenes.module';
import { SolicitudesAdopcionApadrinamientoModule } from './modules/solicitudes-adopcion-apadrinamiento/solicitudes-adopcion-apadrinamiento.module';
import { SolicitudesImagenesModule } from './modules/solicitudes-imagenes/solicitudes-imagenes.module';
import { TamanoAnimalModule } from './modules/tamano-animal/tamano-animal.module';
import { TipoEdadAnimalModule } from './modules/tipo-edad-animal/tipo-edad-animal.module';
import { TiposDocumentoModule } from './modules/tipos-documento/tipos-documento.module';
import { TiposPersonaModule } from './modules/tipos-persona/tipos-persona.module';
import { TiposUsuarioModule } from './modules/tipos-usuario/tipos-usuario.module';
import { TiposVoluntarioModule } from './modules/tipos-voluntario/tipos-voluntario.module';
import { UsuariosAlberguesModule } from './modules/usuarios-albergues/usuarios-albergues.module';
import { LoaderModule } from './modules/loaders/loaders.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    GraphQLModule.forRoot<ApolloDriverConfig>({
      autoSchemaFile: join(process.cwd(), 'src/schema.gql'),
      plugins: [ApolloServerPluginLandingPageLocalDefault()],
      context: ({ req }: { req: Request }) => ({ req }),
      driver: ApolloDriver,
      playground: false,
    }),
    DatabaseModule,
    AuthModule,
    MunicipiosModule,
    EspeciesModule,
    SexoAnimalModule,
    AnimalesModule,
    AlberguesModule,
    AnimalAlbergueModule,
    EstadoAnimalModule,
    NotificacionesInteresadosModule,
    SeguimientosAdopcionModule,
    SeguimientosImagenesModule,
    SolicitudesAdopcionApadrinamientoModule,
    SolicitudesImagenesModule,
    TamanoAnimalModule,
    TipoEdadAnimalModule,
    TiposDocumentoModule,
    TiposPersonaModule,
    TiposUsuarioModule,
    TiposVoluntarioModule,
    UsuariosAlberguesModule,
    LoaderModule,
  ],
})
export class AppModule {}
