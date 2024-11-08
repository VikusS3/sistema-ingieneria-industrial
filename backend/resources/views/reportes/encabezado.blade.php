<style>
    .header {
        margin-bottom: 20px;
        width: 100%;
        text-align: center;
    }

    .header .left,
    .header .right {
        width: 100px;
        display: inline-block;
        vertical-align: middle;

        /* Hacemos flotar los elementos */
    }

    .header-content {
        display: inline-block;
        text-align: center;
        vertical-align: middle;

    }

    .left {
        margin-right: 60px;
    }

    .right {
        margin-left: 60px;
    }

    .logo {
        display: inline-block;
        width: 100px;
        height: 100px;
    }

    .logoFacultad {
        display: inline-block;
        width: 120px;
        height: 100px;
    }

    h1 {
        font-size: 12px;
        text-transform: uppercase
    }

    p {
        font-size: 10px;
    }

    .negrita {
        font-weight: bold;
    }
</style>

<div class="header">
    <div class="left">
        <img src="{{ public_path('images/logo.png') }}" alt="Logo Universidad" class="logo">
    </div>

    <div class="header-content">
        <h1>Universidad Nacional Mayor de San Marcos</h1>
        <p>(Universidad del Perú, DECANA DE AMÉRICA)</p>
        <p class="negrita">Facultad de Ingeniería Industrial</p>
        <p class="negrita">UNIDAD DE POSTGRADO</p>
    </div>

    <div class="right">
        <img src="{{ public_path('images/logoFacultadPostGrado.webp') }}" alt="Logo Facultad" class="logoFacultad">
    </div>
</div>
